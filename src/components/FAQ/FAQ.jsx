import { useState } from "react";
import "./FAQ.css";

const faqItems = [
    {
        id: 1,
        question: "¿Necesito experiencia previa para empezar?",
        answer:
            "No. Adaptamos los ejercicios, cargas y progresiones a tu nivel actual, ya sea que arranques de cero o que busques mejorar tu rendimiento en musculación o powerlifting.",
    },
    {
        id: 2,
        question: "¿Cómo funciona el entrenamiento para adultos mayores a domicilio?",
        answer:
            "Coordinamos días y horarios para entrenar en tu casa en Olavarría. Trabajamos fuerza muscular, equilibrio, estabilidad, movilidad y flexibilidad con foco en prevenir caídas y ganar calidad de vida.",
    },
    {
        id: 3,
        question: "¿Incluyen armado de rutina y seguimiento?",
        answer:
            "Sí. Evaluamos tu punto de partida, definimos objetivos reales y te acompañamos con corrección técnica y ajustes periódicos.",
    },
    {
        id: 4,
        question: "¿Hay que reservar turno o se puede ir directo?",
        answer:
            "Podés escribirnos por WhatsApp antes de venir para coordinar una charla inicial, consultar disponibilidad de horarios y arrancar de la mejor manera.",
    },
];

const FAQ = () => {
    const [openId, setOpenId] = useState(faqItems[0].id);

    const toggleItem = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <section className="faq-section" id="faq">
            <div className="faq-inner">
                <div className="section-heading">
                    <span></span>
                    <h2>Preguntas frecuentes</h2>
                    <span></span>
                </div>

                <div className="faq-list">
                    {faqItems.map((item) => {
                        const isOpen = openId === item.id;

                        return (
                            <article className={`faq-item ${isOpen ? "open" : ""}`} key={item.id}>
                                <button
                                    type="button"
                                    className="faq-question"
                                    onClick={() => toggleItem(item.id)}
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-answer-${item.id}`}
                                >
                                    <span>{item.question}</span>
                                    <i
                                        className={`bi ${isOpen ? "bi-dash-lg" : "bi-plus-lg"}`}
                                        aria-hidden="true"
                                    ></i>
                                </button>

                                {isOpen && (
                                    <div className="faq-answer" id={`faq-answer-${item.id}`}>
                                        <p>{item.answer}</p>
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQ;