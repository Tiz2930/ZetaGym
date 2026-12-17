import "./WhatsappFloat.css";

const WhatsappFloat = () => {
    return (
        <a
            className="floating-whatsapp"
            href="https://api.whatsapp.com/send/?phone=5492284535056&text=Hola%20Ezequiel%2C%20quiero%20consultar%20por%20los%20entrenamientos%20de%20Zeta%20Gym.&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
            title="Contactar por WhatsApp"
        >
            <i className="bi bi-whatsapp" aria-hidden="true"></i>
        </a>
    );
};

export default WhatsappFloat;