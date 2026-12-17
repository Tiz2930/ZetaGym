import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../../assets/Logo.png";
import "./Navbar.css";

const navbarLinks = [
    { id: 1, title: "Inicio", to: "/", hash: "#inicio" },
    { id: 2, title: "Nosotros", to: "/", hash: "#nosotros" },
    { id: 3, title: "Entrenamiento", to: "/", hash: "#entrenamiento" },
    { id: 4, title: "Horarios", to: "/", hash: "#horarios" },
    { id: 5, title: "Ubicación", to: "/", hash: "#ubicacion" },
    { id: 6, title: "Contacto", to: "/", hash: "#contacto" },
];

const sectionIds = ["inicio", "nosotros", "entrenamiento", "horarios", "ubicacion", "contacto"];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("#inicio");
    const { pathname, hash } = useLocation();
    const isManualScrollingRef = useRef(false);
    const scrollTimeoutRef = useRef(null);

    const toggleMenu = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false);

    const lockActiveSection = useCallback((targetHash, duration = 750) => {
        setActiveSection(targetHash || "#inicio");
        isManualScrollingRef.current = true;

        if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
        }

        scrollTimeoutRef.current = setTimeout(() => {
            isManualScrollingRef.current = false;
        }, duration);
    }, []);

    const scrollToHash = useCallback((targetHash) => {
        const normalizedHash = !targetHash || targetHash === "#inicio" ? "#inicio" : targetHash;

        if (normalizedHash === "#inicio") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            lockActiveSection("#inicio");
            return;
        }

        const target = document.querySelector(normalizedHash);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
            lockActiveSection(normalizedHash);
        }
    }, [lockActiveSection]);

    useEffect(() => {
        return () => {
            if (scrollTimeoutRef.current) {
                clearTimeout(scrollTimeoutRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (pathname !== "/") {
            setActiveSection("");
            return;
        }

        if (hash) {
            const timer = setTimeout(() => {
                scrollToHash(hash);
            }, 60);
            return () => clearTimeout(timer);
        }

        setActiveSection("#inicio");
    }, [pathname, hash, scrollToHash]);

    useEffect(() => {
        if (pathname !== "/") return;

        const elements = sectionIds
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        if (!elements.length) return;

        const updateActiveFromScroll = () => {
            if (isManualScrollingRef.current) return;

            if (window.scrollY < 120) {
                setActiveSection("#inicio");
                return;
            }

            const nearBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

            if (nearBottom) {
                const lastVisible = [...elements].reverse().find((el) => el.id);
                if (lastVisible) {
                    setActiveSection(`#${lastVisible.id}`);
                }
                return;
            }

            const referenceLine = window.scrollY + 140;
            let currentId = elements[0].id;

            for (const el of elements) {
                if (el.offsetTop <= referenceLine) {
                    currentId = el.id;
                }
            }

            setActiveSection(`#${currentId}`);
        };

        const observer = new IntersectionObserver(
            () => {
                updateActiveFromScroll();
            },
            {
                rootMargin: "-15% 0px -65% 0px",
                threshold: [0, 0.25, 0.5],
            }
        );

        elements.forEach((el) => observer.observe(el));
        window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
        updateActiveFromScroll();

        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", updateActiveFromScroll);
        };
    }, [pathname]);

    const handleLinkClick = (event, item) => {
        closeMenu();

        if (pathname === "/") {
            event.preventDefault();
            const destination = `${item.to}${item.hash}`;
            window.history.replaceState(null, "", destination);
            scrollToHash(item.hash);
        }
    };

    return (
        <header className="navbar">
            <div className="navbar-inner">
                <Link
                    to="/"
                    className="navbar-logo"
                    onClick={(event) => {
                        closeMenu();
                        if (pathname === "/") {
                            event.preventDefault();
                            window.history.replaceState(null, "", "/#inicio");
                            scrollToHash("#inicio");
                        }
                    }}
                >
                    <img src={Logo} alt="Zeta Gym" />
                </Link>

                <button
                    type="button"
                    className="navbar-btn"
                    onClick={toggleMenu}
                    aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={isOpen}
                >
                    <i className={isOpen ? "bi bi-x-lg" : "bi bi-list"}></i>
                </button>

                <div className={`navbar-menu ${isOpen ? "active" : ""}`}>
                    <nav className="navbar-nav" aria-label="Navegación principal">
                        <ul className="navbar-links">
                            {navbarLinks.map((item) => {
                                const destination = `${item.to}${item.hash}`;
                                const isActive = pathname === "/" && activeSection === item.hash;

                                return (
                                    <li key={item.id}>
                                        <Link
                                            to={destination}
                                            className={isActive ? "active-link" : ""}
                                            aria-current={isActive ? "page" : undefined}
                                            onClick={(event) => handleLinkClick(event, item)}
                                        >
                                            {item.title}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Navbar;