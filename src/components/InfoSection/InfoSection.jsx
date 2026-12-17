import { useEffect, useState } from "react";
import "./InfoSection.css";

const getGymStatus = () => {
    const now = new Date();
    const argTime = new Date(
        now.toLocaleString("en-US", { timeZone: "America/Argentina/Buenos_Aires" })
    );
    const day = argTime.getDay(); // 0 = Dom, 1 = Lun ... 6 = Sáb
    const minutes = argTime.getHours() * 60 + argTime.getMinutes();

    if (day >= 1 && day <= 5) {
        const morning = minutes >= 8 * 60 && minutes < 12 * 60;
        const afternoon = minutes >= 14 * 60 && minutes < 21 * 60;
        return morning || afternoon;
    }

    if (day === 6) {
        return minutes >= 9 * 60 && minutes < 12 * 60;
    }

    return false;
};

const InfoSection = () => {
    const [isOpenNow, setIsOpenNow] = useState(getGymStatus);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsOpenNow(getGymStatus());
        }, 60000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="info-section" id="horarios">
            <div className="info-columns">
                <article className="info-block hours-block">
                    <div className="info-title">
                        <svg viewBox="0 0 48 48" aria-hidden="true">
                            <circle cx="24" cy="24" r="18" />
                            <path d="M24 12v13l9 5" />
                        </svg>
                        <div>
                            <h2>Horarios de atención</h2>
                            <span className={`status-badge ${isOpenNow ? "open" : "closed"}`}>
                                <span className="status-dot" aria-hidden="true"></span>
                                {isOpenNow ? "Abierto ahora" : "Cerrado ahora"}
                            </span>
                        </div>
                    </div>

                    <p>
                        <strong>Lunes a viernes:</strong>
                        <br />
                        08:00 a 12:00 hs y 14:00 a 21:00 hs
                    </p>
                    <p>
                        <strong>Sábados:</strong>
                        <br />
                        09:00 a 12:00 hs
                    </p>
                    <p>
                        <strong>Domingos:</strong>
                        <br />
                        Cerrado
                    </p>
                </article>

                <article className="info-block address-block" id="ubicacion">
                    <div className="info-title">
                        <svg className="pin-icon" viewBox="0 0 48 48" aria-hidden="true">
                            <path d="M24 44S8 27 8 18a16 16 0 1 1 32 0c0 9-16 26-16 26z" />
                            <circle cx="24" cy="18" r="5" className="pin-hole" />
                        </svg>
                        <h2>Dirección</h2>
                    </div>
                    <p>
                        Chiclana 1276,
                        <br />
                        Olavarría,
                        <br />
                        Provincia de Buenos Aires
                    </p>
                    <a
                        className="map-card"
                        href="https://www.google.com/maps/search/?api=1&query=Chiclana+1276%2C+Olavarr%C3%ADa%2C+Buenos+Aires"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Abrir ubicación de Zeta Gym en Google Maps"
                    >
                        <iframe
                            title="Mapa de Chiclana 1276, Olavarría"
                            loading="lazy"
                            src="https://maps.google.com/maps?q=Chiclana+1276,+Olavarr%C3%ADa,+Buenos+Aires&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                        <span className="map-label">📍 Chiclana 1276 · Abrir Google Maps ↗</span>
                    </a>
                </article>
            </div>

            <div
                className="info-photo"
                role="img"
                aria-label="Discos y barra de entrenamiento"
            >
                <div className="photo-slogan">
                    Disciplina
                    <br />
                    <em>es libertad</em>
                </div>
            </div>
        </section>
    );
};

export default InfoSection;