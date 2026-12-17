import Logo from "../../assets/Logo.png";
import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <a className="footer-brand" href="#inicio">
        <img src={Logo} alt="Zeta Gym" />
        <span></span>
        <small>Gimnasio &amp; entrenamiento personal</small>
      </a>

      <div className="social-links">
        <a
          className="social-whatsapp"
          href="https://api.whatsapp.com/send/?phone=5492284535056&text=Hola%20Zeta%20Gym&type=phone_number&app_absent=0"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp de Zeta Gym"
          title="WhatsApp"
        >
          <i className="bi bi-whatsapp" aria-hidden="true"></i>
        </a>

        <a
          className="social-instagram"
          href="https://www.instagram.com/zetagym.arg/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram de Zeta Gym"
          title="Instagram"
        >
          <i className="bi bi-instagram" aria-hidden="true"></i>
        </a>

        <a
          className="social-tiktok"
          href="https://www.tiktok.com/@ezeok.ok?_r=1&_t=ZS-9CJJCpkaFCH/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Tiktok de Zeta Gym"
          title="Tiktok"
        >
          <i className="bi bi-tiktok" aria-hidden="true"></i>
        </a>
      </div>

      <p className="footer-slogan">Entrená · Superate · Lográ</p>
      <p className="copyright">© {year} Zeta Gym · Olavarría</p>
    </footer>
  );
};

export default Footer;
