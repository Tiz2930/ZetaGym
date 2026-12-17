import "./Specialties.css";

const specialties = [
    {
        id: 1,
        title: "Musculación",
        description: "Mejorá tu fuerza, resistencia y bienestar general.",
        icon: "bi-activity",
    },
    {
        id: 2,
        title: "Powerlifting",
        description: "Entrenamiento específico para llevar tu fuerza al máximo.",
        icon: "bi-trophy",
    },
    {
        id: 3,
        title: "Entrenamiento personalizado",
        description: "Planes adaptados a tus objetivos, con seguimiento constante.",
        icon: "bi-person-check",
    },
    {
        id: 4,
        title: "Adultos mayores a domicilio",
        badge: "Nuevo",
        description:
            "Fortalecé músculos, mejorá el equilibrio y la movilidad, y prevení caídas desde casa.",
        icon: "bi-house-heart",
    },
];

const steps = [
    {
        number: "01",
        title: "Evaluación inicial",
        text: "Definimos tu punto de partida, experiencia y metas reales.",
    },
    {
        number: "02",
        title: "Plan a medida",
        text: "Rutinas progresivas con foco en técnica, seguridad y constancia.",
    },
    {
        number: "03",
        title: "Seguimiento cercano",
        text: "Acompañamiento continuo en el gimnasio o a domicilio en Olavarría.",
    },
];

const Specialties = () => {
    return (
        <section className="specialties" id="entrenamiento">
            <div className="section-heading">
                <span></span>
                <h2>Especialidades</h2>
                <span></span>
            </div>

            <div className="specialty-grid">
                {specialties.map((item) => (
                    <article className="specialty-card" key={item.id}>
                        <div className="round-icon">
                            <i className={`bi ${item.icon}`} aria-hidden="true"></i>
                        </div>
                        <h3>
                            {item.title}
                            {item.badge && <span className="specialty-badge">{item.badge}</span>}
                        </h3>
                        <p>{item.description}</p>
                    </article>
                ))}
            </div>

            <div className="method-box">
                <div className="method-header">
                    <p className="method-eyebrow">Cómo trabajamos</p>
                    <h3>Moverse es invertir en calidad de vida, a cualquier edad</h3>
                </div>

                <div className="method-steps">
                    {steps.map((step) => (
                        <div className="method-step" key={step.number}>
                            <span className="step-number">{step.number}</span>
                            <h4>{step.title}</h4>
                            <p>{step.text}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="trainer-line" id="nosotros">
                <span></span>
                <div>
                    <p>Dueño y personal trainer</p>
                    <h2>Ezequiel Acuña</h2>
                </div>
                <span></span>
            </div>
        </section>
    );
};

export default Specialties;