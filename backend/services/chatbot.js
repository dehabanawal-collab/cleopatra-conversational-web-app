/* Cleopatra chatbot: reads cleopatra.json and matches questions to answers. */
(function (root) {
  "use strict";

  function createBot(data) {
    const rules = data.responseRules;
    const stop = new Set(data.stopWords);
    let lastIntent = null;
    const lastAnswer = {};

    // lower-case, strip punctuation, apply synonyms
    function normalise(text) {
      return text.toLowerCase()
        .replace(/['’]s\b/g, "")
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/).filter(Boolean)
        .map(w => (Object.hasOwn(data.synonyms, w) ? data.synonyms[w] : w))
        .join(" ");
    }

    // meaningful words only; if none are left (e.g. "who are you"), keep them all
    function tokens(clean) {
      const all = clean.split(" ").filter(Boolean);
      const useful = all.filter(w => !stop.has(w));
      return useful.length ? useful : all;
    }

    // Levenshtein edit distance, used to forgive typos
    function distance(a, b) {
      let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
      for (let i = 1; i <= a.length; i++) {
        const row = [i];
        for (let j = 1; j <= b.length; j++) {
          row[j] = Math.min(prev[j] + 1, row[j - 1] + 1,
                            prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        }
        prev = row;
      }
      return prev[b.length];
    }

    function sameWord(a, b) {
      if (a === b || a + "s" === b || b + "s" === a) return true;
      const shortest = Math.min(a.length, b.length);
      if (shortest < 5) return false;
      return distance(a, b) <= (shortest >= 8 ? 2 : 1);
    }

    const hasPhrase = (clean, phrase) => ` ${clean} `.includes(` ${phrase} `);

    // Dice similarity between two word lists (0 to 1)
    function similarity(a, b) {
      const unused = [...b];
      let hits = 0;
      for (const word of a) {
        const i = unused.findIndex(other => sameWord(word, other));
        if (i !== -1) { hits++; unused.splice(i, 1); }
      }
      return (2 * hits) / (a.length + b.length);
    }

    function keywordScore(clean, words, keywords) {
      let total = 0;
      for (const keyword of keywords) {
        const k = normalise(keyword);
        if (k.includes(" ")) {
          if (hasPhrase(clean, k)) total += 1.5;      // phrases are stronger evidence
        } else if (words.some(w => sameWord(w, k))) {
          total += 1;
        }
      }
      return Math.min(total / 1.5, 1);
    }

    // score every intent, best first
    function rank(question) {
      const clean = normalise(question);
      const words = tokens(clean);
      return data.intents.map(intent => {
        let example = 0, exact = false;
        for (const sample of intent.examples) {
          const s = normalise(sample);
          if (s === clean) exact = true;
          example = Math.max(example, similarity(words, tokens(s)));
        }
        const keyword = keywordScore(clean, words, intent.keywords);
        // either signal can be enough; both together score highest
        const combined = rules.weights.example * example + rules.weights.keyword * keyword;
        const score = exact ? 2 : Math.max(combined, 0.8 * example, 0.7 * keyword) + 0.1 * combined;
        return { intent, score };
      }).sort((a, b) => b.score - a.score);
    }

    function pick(list, key) {
      let options = list;
      if (rules.avoidRepeatingAnswers && list.length > 1) {
        options = list.filter(item => item !== lastAnswer[key]);
      }
      const choice = options[Math.floor(Math.random() * options.length)];
      lastAnswer[key] = choice;
      return choice;
    }

    function reply(input) {
      const result = (text, intent = null, score = 0) => ({ text, intent, score });
      const raw = String(input || "").trim();
      const clean = normalise(raw);
      if (!clean) return result(rules.emptyInput);

      // 1. special rules (safety first), checked before the length limit
      const special = [...rules.specialRules].sort((a, b) => a.priority - b.priority);
      for (const rule of special) {
        const match = rule.patterns.find(p => hasPhrase(clean, normalise(p)));
        if (match) {
          lastIntent = null;
          return result(rule.response.replace("{match}", match), rule.id, 1);
        }
      }
      if (raw.length > rules.maxInputLength) return result(rules.tooLong);

      // 2. follow-up such as "tell me more"
      if (rules.followUpPhrases.some(p => normalise(p) === clean)) {
        if (!lastIntent) return result(rules.noTopic);
        const extra = lastIntent.more;
        const id = lastIntent.id;
        lastIntent = { id };                           // each extra fact is told once
        return result(extra || rules.noMore, id, 1);
      }

      // 3. match against the knowledge base
      const [best, second] = rank(raw);
      if (best.score < rules.minScore) return result(pick(rules.fallback, "fallback"));
      if (second.score >= rules.minScore && best.score - second.score < rules.ambiguityMargin) {
        lastIntent = null;
        return result(rules.clarify.replace("{a}", best.intent.topic)
                                   .replace("{b}", second.intent.topic), "clarify", best.score);
      }

      lastIntent = best.intent;
      let text = pick(best.intent.answers, best.intent.id);
      const style = data.personality;
      const smallTalk = ["greeting", "how_are_you", "compliment", "insult", "help", "thanks", "goodbye", "death"];
      if (!smallTalk.includes(best.intent.id) && Math.random() < style.flourishChance) {
        text = pick(style.flourishes, "flourish") + " " + text;
      }
      return result(text, best.intent.id, best.score);
    }

    return { reply, rank };
  }

  // ---- Browser chat interface ----
  function startChat() {
    const $ = id => document.getElementById(id);
    let bot = null;

    function addMessage(who, text) {
      const p = document.createElement("p");
      p.className = who;
      p.textContent = text;                            // textContent prevents HTML injection
      $("log").appendChild(p);
      $("log").scrollTop = $("log").scrollHeight;
    }

    function load(data) {
      bot = createBot(data);
      $("loader").hidden = true;
      $("question").disabled = $("send").disabled = false;
      $("log").textContent = "";
      addMessage("bot", data.bot.welcome);
      $("question").focus();
    }

    $("form").addEventListener("submit", event => {
      event.preventDefault();
      const question = $("question").value.trim();
      if (!bot || !question) return;
      addMessage("user", question);
      addMessage("bot", bot.reply(question).text);
      $("question").value = "";
    });

    // fallback when the page is opened directly from disk
    $("file").addEventListener("change", async event => {
      try {
        load(JSON.parse(await event.target.files[0].text()));
      } catch (error) {
        addMessage("bot", "That file could not be read: " + error.message);
      }
    });

    fetch("cleopatra.json")
      .then(response => {
        if (!response.ok) throw new Error(response.status);
        return response.json();
      })
      .then(load)
      .catch(() => { $("loader").hidden = false; });
  }

  if (typeof module !== "undefined" && module.exports) module.exports = { createBot };
  if (root.document) startChat();
})(typeof window !== "undefined" ? window : globalThis);