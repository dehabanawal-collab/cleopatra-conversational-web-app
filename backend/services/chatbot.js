
/**
 * @module backend/services/chatbot
 * @description Contains the chatbot matching system. It processes user
 * questions, compares them with the JSON knowledge base and selects
 * appropriate responses.
 */

/**
 * Creates a chatbot using the supplied knowledge base.
 *
 * The chatbot normalises questions, recognises similar words,
 * calculates intent scores and selects suitable responses.
 *
 * @param {Object} data - Chatbot knowledge base containing intents,
 * response rules, synonyms, stop words and personality settings.
 * @returns {Object} An object containing the reply and rank functions.
 */
export function createBot(data) {
    const rules = data.responseRules || {};
    const stop = new Set(data.stopWords || []);
    const synonyms = data.synonyms || {};

    let lastIntent = null;
    const lastAnswer = {};

    /**
     * Converts text to lowercase, removes unnecessary characters
     * and replaces words using the JSON synonyms.
     *
     * @param {string} text - Text to normalise.
     * @returns {string} The cleaned and normalised text.
     */
    function normalise(text) {
        return String(text || "")
            .toLowerCase()
            .replace(/['â€™]s\b/g, "")
            .replace(/[^a-z0-9\s]/g, " ")
            .split(/\s+/)
            .filter(Boolean)
            .map(word => Object.hasOwn(synonyms, word) ? synonyms[word] : word)
            .join(" ");
    }

    /**
     * Removes stop words to keep the most useful words for matching.
     *
     * @param {string} clean - Normalised text.
     * @returns {string[]} An array of useful words.
     */
    function tokens(clean) {
        const all = clean.split(" ").filter(Boolean);
        const useful = all.filter(word => !stop.has(word));

        return useful.length ? useful : all;
    }

    /**
     * Calculates the edit distance between two words.
     * This helps recognise spelling mistakes.
     *
     * @param {string} a - First word.
     * @param {string} b - Second word.
     * @returns {number} The minimum number of edits required.
     */
    function distance(a, b) {
        let previous = Array.from(
            { length: b.length + 1 },
            (_, index) => index
        );

        for (let i = 1; i <= a.length; i++) {
            const current = [i];

            for (let j = 1; j <= b.length; j++) {
                current[j] = Math.min(
                    previous[j] + 1,
                    current[j - 1] + 1,
                    previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
                );
            }

            previous = current;
        }

        return previous[b.length];
    }

    /**
     * Checks whether two words are equal, simple plurals
     * or close enough to account for small spelling mistakes.
     *
     * @param {string} a - First word.
     * @param {string} b - Second word.
     * @returns {boolean} True if the words are considered similar.
     */
    function sameWord(a, b) {
        if (a === b || a + "s" === b || b + "s" === a) {
            return true;
        }

        const shortest = Math.min(a.length, b.length);

        if (shortest < 5) {
            return false;
        }

        return distance(a, b) <= (shortest >= 8 ? 2 : 1);
    }

    /**
     * Checks whether a complete phrase appears in the cleaned text.
     *
     * @param {string} clean - Normalised text.
     * @param {string} phrase - Phrase to search for.
     * @returns {boolean} True if the phrase is found.
     */
    function hasPhrase(clean, phrase) {
        return ` ${clean} `.includes(` ${phrase} `);
    }

    /**
     * Compares two word lists and calculates their similarity.
     *
     * @param {string[]} a - First list of words.
     * @param {string[]} b - Second list of words.
     * @returns {number} Similarity score between 0 and 1.
     */
    function similarity(a, b) {
        const unused = [...b];
        let hits = 0;

        for (const word of a) {
            const index = unused.findIndex(other => sameWord(word, other));

            if (index !== -1) {
                hits++;
                unused.splice(index, 1);
            }
        }

        return (2 * hits) / (a.length + b.length);
    }

    /**
     * Calculates a score based on matching intent keywords.
     *
     * @param {string} clean - Normalised user question.
     * @param {string[]} words - Useful words from the question.
     * @param {string[]} keywords - Keywords belonging to an intent.
     * @returns {number} Keyword matching score between 0 and 1.
     */
    function keywordScore(clean, words, keywords) {
        let total = 0;

        for (const keyword of keywords || []) {
            const cleanKeyword = normalise(keyword);

            if (cleanKeyword.includes(" ")) {
                if (hasPhrase(clean, cleanKeyword)) {
                    total += 1.5;
                }
            } else if (words.some(word => sameWord(word, cleanKeyword))) {
                total += 1;
            }
        }

        return Math.min(total / 1.5, 1);
    }

    /**
     * Ranks the knowledge-base intents according to how closely
     * their examples and keywords match the user's question.
     *
     * @param {string} question - User's question.
     * @returns {Object[]} Intents sorted from highest to lowest score.
     */
    function rank(question) {
        const clean = normalise(question);
        const words = tokens(clean);

        return (data.intents || []).map(intent => {
            let exampleScore = 0;
            let exact = false;

            for (const sample of intent.examples || []) {
                const cleanSample = normalise(sample);

                if (cleanSample === clean) {
                    exact = true;
                }

                exampleScore = Math.max(
                    exampleScore,
                    similarity(words, tokens(cleanSample))
                );
            }

            const keywords = keywordScore(
                clean,
                words,
                intent.keywords || []
            );

            const weights = rules.weights || {
                example: 0.65,
                keyword: 0.35
            };

            const combined =
                (weights.example ?? 0.65) * exampleScore +
                (weights.keyword ?? 0.35) * keywords;

            const score = exact
                ? 2
                : Math.max(
                    combined,
                    0.8 * exampleScore,
                    0.7 * keywords
                ) + 0.1 * combined;

            return { intent, score };
        }).sort((a, b) => b.score - a.score);
    }

    /**
     * Selects a random item from a list.
     * When enabled, avoids repeating the previous answer for the same key.
     *
     * @param {Array} list - Available response options.
     * @param {string} key - Key used to track the previous selection.
     * @returns {*} Selected item, or null if the list is empty.
     */
    function pick(list, key) {
        if (!Array.isArray(list) || list.length === 0) {
            return null;
        }

        let options = list;

        if (rules.avoidRepeatingAnswers && list.length > 1) {
            options = list.filter(item => item !== lastAnswer[key]);
        }

        const choice = options[
            Math.floor(Math.random() * options.length)
        ];

        lastAnswer[key] = choice;

        return choice;
    }

    /**
     * Processes a user message and generates Cleopatra's response.
     *
     * Handles special rules, follow-up questions, intent matching,
     * clarification requests and additional media or links.
     *
     * @param {string} input - Message entered by the user.
     * @returns {Object} Response containing text, intent, score
     * and any additional media or link information.
     */
    function reply(input) {
        const result = (text, intent = null, score = 0, extra = {}) => ({
            text: text ?? "I have no answer for that question. Ask me about my life or my kingdom.",
            intent,
            score,
            ...extra
        });

        const raw = String(input || "").trim();
        const clean = normalise(raw);

        if (!clean) {
            return result(rules.emptyInput || "Please enter a question.");
        }

        // Check special rules before matching normal questions.
        const specialRules = [...(rules.specialRules || [])]
            .sort((a, b) => a.priority - b.priority);

        for (const rule of specialRules) {
            const match = (rule.patterns || []).find(pattern =>
                hasPhrase(clean, normalise(pattern))
            );

            if (match) {
                lastIntent = null;

                return result(
                    (rule.response || "").replace("{match}", match),
                    rule.id,
                    1
                );
            }
        }

        if (raw.length > (rules.maxInputLength ?? 300)) {
            return result(rules.tooLong || "Please ask me a shorter question.");
        }

        // Handle follow-up questions such as "tell me more".
        const followUpPhrases = rules.followUpPhrases || [];

        if (followUpPhrases.some(phrase => normalise(phrase) === clean)) {
            if (!lastIntent) {
                return result(rules.noTopic || "Please name a subject first.");
            }

            const extra = lastIntent.more;
            const id = lastIntent.id;

            lastIntent = { id };

            return result(extra || rules.noMore || "I have told you what I can about that.", id, 1);
        }

        // Match the question against the JSON intents.
        const ranked = rank(raw);
        const best = ranked[0];
        const second = ranked[1];

        if (!best || best.score < (rules.minScore ?? 0.2)) {
            lastIntent = null;

            return result(
                pick(rules.fallback, "fallback") ||
                "That is beyond my royal knowledge. Ask me about my life, my reign or Egypt."
            );
        }

        // Ask the user to clarify if two topics have similar scores.
        if (
            second &&
            second.score >= (rules.minScore ?? 0.2) &&
            best.score - second.score < (rules.ambiguityMargin ?? 0.05)
        ) {
            lastIntent = null;

            const clarification = (rules.clarify || "Do you ask about {a} or {b}?")
                .replace("{a}", best.intent.topic || best.intent.id)
                .replace("{b}", second.intent.topic || second.intent.id);

            return result(clarification, "clarify", best.score);
        }

        // Save the matched intent for possible follow-up questions.
        lastIntent = best.intent;

        let answer = pick(best.intent.answers, best.intent.id);

        // Add a personality flourish to some answers.
        const style = data.personality || {};
        const smallTalk = [
            "greeting",
            "how_are_you",
            "compliment",
            "insult",
            "help",
            "thanks",
            "goodbye",
            "death"
        ];

        if (
            !smallTalk.includes(best.intent.id) &&
            Array.isArray(style.flourishes) &&
            style.flourishes.length > 0 &&
            Math.random() < (style.flourishChance || 0)
        ) {
            answer = `${pick(style.flourishes, "flourish")} ${answer || ""}`.trim();
        }

        // Extra content to send to the frontend when needed.
        const extra = {};

        // Automatically send the movie poster whenever the movie topic is matched.
        if (best.intent.id === "elizabeth_taylor_movie") {

            // If the user only asks for the poster, send no text.
            const posterOnlyWords = ["poster", "image", "picture", "show me"];

            const asksForPosterOnly = posterOnlyWords.some(word =>
                hasPhrase(clean, word)
            );

            console.log("MOVIE POSTER DATA:", best.intent.media);
            extra.media = best.intent.media;

            if (asksForPosterOnly) {
                answer = "";
            }
        }

        // Send the Spotify link when the user asks about ancient Egyptian music.
        if (best.intent.id === "ancient_egyptian_music") {
            extra.link = best.intent.link;
        }

        return result(answer, best.intent.id, best.score, extra);
    }

    return { reply, rank };
}
