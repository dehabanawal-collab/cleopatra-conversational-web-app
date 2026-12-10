
/**
 * @fileoverview Interactive timeline showing important events
 * in Cleopatra VII's life.
 * @module frontend/pages/TimeLine
 */

import { useState } from "react";
import "./TimeLine.css";

/**
 * Cleopatra's important historical events.
 * Each event contains its year, title and description.
 *
 * @type {Array<{year: string, title: string, description: string}>}
 */
const events = [
    {
        year: "69 BC",
        title: "Cleopatra is Born",
        description:
            "Cleopatra VII is born in Alexandria, Egypt. She belongs to the Ptolemaic royal family and is the daughter of King Ptolemy XII."
    },
    {
        year: "51 BC",
        title: "Becomes Queen of Egypt",
        description:
            "After her father's death, Cleopatra becomes ruler alongside her younger brother Ptolemy XIII. She is around 18 years old."
    },
    {
        year: "48 BC",
        title: "Meets Julius Caesar",
        description:
            "After being forced out of power by her brother's supporters, Cleopatra meets Julius Caesar in Alexandria and gains his support."
    },
    {
        year: "47 BC",
        title: "Birth of Caesarion",
        description:
            "Cleopatra gives birth to Ptolemy XV Caesarion, her son with Julius Caesar. She returns to the throne with Roman support."
    },
    {
        year: "46 BC",
        title: "Cleopatra Visits Rome",
        description:
            "Cleopatra travels to Rome and stays as a guest of Julius Caesar. Her presence shows the important political connection between Egypt and Rome."
    },
    {
        year: "44 BC",
        title: "Caesar Is Assassinated",
        description:
            "Julius Caesar is assassinated in Rome. Cleopatra returns to Egypt, where she continues to protect her position as queen."
    },
    {
        year: "41 BC",
        title: "Meets Mark Antony",
        description:
            "Cleopatra meets the Roman leader Mark Antony in Tarsus. They develop a close relationship and form a political alliance."
    },
    {
        year: "40 BC",
        title: "Birth of the Twins",
        description:
            "Cleopatra gives birth to twins, Alexander Helios and Cleopatra Selene, her children with Mark Antony."
    },
    {
        year: "37 BC",
        title: "Antony and Cleopatra Reunite",
        description:
            "Cleopatra and Antony reunite in the East. Their political alliance becomes stronger, and Antony grants her control over additional territories."
    },
    {
        year: "36 BC",
        title: "Birth of Ptolemy Philadelphus",
        description:
            "Cleopatra and Mark Antony welcome their third child together, Ptolemy Philadelphus."
    },
    {
        year: "34 BC",
        title: "Donations of Alexandria",
        description:
            "Antony holds a ceremony in Alexandria and announces new territories for Cleopatra and their children, strengthening their royal claims."
    },
    {
        year: "31 BC",
        title: "Battle of Actium",
        description:
            "The forces of Cleopatra and Antony are defeated by Octavian at the Battle of Actium. Their power and control over the eastern Mediterranean begin to collapse."
    },
    {
        year: "30 BC",
        title: "The End of Cleopatra's Reign",
        description:
            "After Octavian takes Alexandria, Mark Antony and Cleopatra die. Egypt becomes a province of the Roman Empire, ending the Ptolemaic dynasty."
    }
];

/**
 * Timeline page component.
 * Allows visitors to select historical events and view their descriptions.
 *
 * @returns {JSX.Element} The interactive timeline interface.
 */
function Timeline() {

    const [selectedEvent, setSelectedEvent] = useState(null);

    return (
        <main className="timeline-page">

            <h1 className="timeline-title">
                Cleopatra's Timeline
            </h1>

            <p className="timeline-subtitle">
                Discover the important moments of my life
            </p>

            <section className="timeline-container">

                <div className="timeline-line"></div>

                {events.map((event, index) => (

                    <div
                        className={`timeline-event ${
                            index % 2 === 0 ? "left-event" : "right-event"
                        }`}
                        key={event.year}
                    >

                        {/* Event information */}
                        <div className="timeline-event-content">

                            <h2>{event.year}</h2>

                            <h3>{event.title}</h3>

                            {selectedEvent === index && (
                                <p className="timeline-description">
                                    {event.description}
                                </p>
                            )}

                        </div>

                        {/* Clickable timeline circle */}
                        <button
                            className={`timeline-circle ${
                                selectedEvent === index ? "selected" : ""
                            }`}
                            onClick={() =>
                                setSelectedEvent(
                                    selectedEvent === index ? null : index
                                )
                            }
                            aria-label={`Show details about ${event.title}`}
                        />

                    </div>

                ))}

            </section>

        </main>
    );
}

export default Timeline;
