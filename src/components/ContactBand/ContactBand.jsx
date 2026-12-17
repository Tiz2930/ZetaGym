import "./ContactBand.css";

const WHATSAPP_GYM =
    "https://api.whatsapp.com/send/?phone=5492284535056&text=Hola%20Ezequiel%2C%20quiero%20consultar%20por%20los%20entrenamientos%20en%20Zeta%20Gym.&type=phone_number&app_absent=0";

const WHATSAPP_SENIORS =
    "https://api.whatsapp.com/send/?phone=5492284535056&text=Hola%20Ezequiel%2C%20quiero%20consultar%20por%20el%20entrenamiento%20a%20domicilio%20para%20adultos%20mayores.&type=phone_number&app_absent=0";

const ContactBand = () => {
    return (
        <section className="contact-band" id="contacto">
            <div className="contact-inner">
                <div className="contact-copy">
                    <div className="whatsapp-symbol">
                        <i className="bi bi-whatsapp" aria-hidden="true"></i>
                    </div>
                    <div>
                        <p className="eyebrow">¿Empezamos?</p>
                        <h2>Tu próximo objetivo empieza hoy.</h2>
                        <p>Escribinos por WhatsApp según el entrenamiento que estás buscando.</p>
                    </div>
                </div>

                <div className="contact-actions">
                    <a
                        className="button-green"
                        href={WHATSAPP_GYM}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <i className="bi bi-whatsapp" aria-hidden="true"></i>
                        Gimnasio / Personalizado
                    </a>

                    <a
                        className="button-outline-red"
                        href={WHATSAPP_SENIORS}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <i className="bi bi-house-heart" aria-hidden="true"></i>
                        Adultos mayores a domicilio
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ContactBand;