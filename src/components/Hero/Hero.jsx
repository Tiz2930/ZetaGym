import Logo from "../../assets/Logo.png";
import "./Hero.css";

const Hero = () => {
    return (
        <section className="hero" id="inicio">
            <div className="hero-overlay" aria-hidden="true"></div>

            <div className="hero-content">
                <img className="hero-logo" src={Logo} alt="Zeta Gym" />
                <p className="eyebrow">Gimnasio &amp; entrenamiento personal</p>
                <h1>
                    Tu mejor versión
                    <br />
                    empieza <em>acá</em>
                </h1>
                <div className="red-rule" aria-hidden="true"></div>
                <p className="hero-copy">
                    Musculación, powerlifting y entrenamiento
                    <br className="desktop-only" /> personalizado.
                </p>
                <a className="button button-red" href="#entrenamiento">
                    Conocé más <span className="arrow" aria-hidden="true">→</span>
                </a>
            </div>

            <div className="hero-motto" aria-hidden="true">
                <img src={Logo} alt="" />
                <p>
                    Disciplina
                    <br />
                    hoy, resultados
                    <br />
                    mañana
                </p>
            </div>
        </section>
    );
};

export default Hero;