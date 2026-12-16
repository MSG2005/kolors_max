
import React, { useState, useEffect } from "react";
import "./Navbar.css";

/* =========================================
   PREMIUM SVG NAVIGATION ICONS
   ========================================= */

function NavIcon({ name, size = 19 }) {
    const icons = {
        home: (
            <>
                <path d="m3 10 9-7 9 7" />
                <path d="M5 9v12h14V9" />
                <path d="M9 21v-8h6v8" />
            </>
        ),

        body: (
            <>
                <path d="M3 12h4l3-8 4 16 3-8h4" />
            </>
        ),

        skin: (
            <>
                <path d="M12 2l2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8L12 2Z" />
                <path d="M5 2v6M2 5h6" />
                <path d="M19 16v6M16 19h6" />
            </>
        ),

        hair: (
            <>
                <path d="M4 9V6a2 2 0 0 1 2-2h3" />
                <path d="M15 4h3a2 2 0 0 1 2 2v3" />
                <path d="M20 15v3a2 2 0 0 1-2 2h-3" />
                <path d="M9 20H6a2 2 0 0 1-2-2v-3" />
                <path d="M8 11c0-5 8-5 8 0" />
                <path d="M9 15c2 2 4 2 6 0" />
                <path d="M9 11h.01M15 11h.01" />
            </>
        ),

        travel: (
            <>
                <path d="M17 21v-8l-5-3V3.5a1.5 1.5 0 0 0-3 0V10l-6 4v3l6-2v4l-2 2v1l3.5-1 3.5 1v-1l-2-2v-4l5 2" />
            </>
        ),

        faq: (
            <>
                <circle cx="12" cy="12" r="9.5" />
                <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4" />
                <path d="M12 17h.01" />
            </>
        ),

        calendar: (
            <>
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M16 3v4M8 3v4M3 10h18" />
                <path d="m8 15 3 3 5-5" />
            </>
        ),

        arrow: (
            <>
                <path d="M7 17 17 7M7 7h10v10" />
            </>
        ),

        menu: (
            <>
                <path d="M4 6h16M4 12h16M4 18h16" />
            </>
        ),

        close: (
            <>
                <path d="m6 6 12 12M18 6 6 18" />
            </>
        ),
    };

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="luxe-nav-icon"
            aria-hidden="true"
            focusable="false"
        >
            {icons[name]}
        </svg>
    );
}

/* =========================================
   NAVIGATION LINKS
   ========================================= */

const navigation = [
    {
        label: "Home",
        href: "#home",
        icon: "home",
    },
    {
        label: "Hair Restoration",
        href: "#weight-management",
        icon: "body",
    },
    {
        label: "Non-Invasive Weight Loss",
        href: "#skin-treatments",
        icon: "skin",
    },
    {
        label: "Skin Treatments",
        href: "#hair-restoration",
        icon: "hair",
    },
    {
        label: "Travel Information",
        href: "#packages",
        icon: "travel",
    },
    {
        label: "FAQs",
        href: "#faq",
        icon: "faq",
    },
];

/* =========================================
   MAIN NAVBAR
   ========================================= */

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState(
        () => window.location.hash || "#home"
    );

    useEffect(() => {
        const sync = () => {
            setScrolled(window.scrollY > 45);
        };

        const key = (e) => {
            if (e.key === "Escape") {
                setOpen(false);
            }
        };

        const resize = () => {
            if (window.innerWidth > 1200) {
                setOpen(false);
            }
        };

        const hashChange = () => {
            setActive(window.location.hash || "#home");
        };

        sync();

        window.addEventListener("scroll", sync, {
            passive: true,
        });

        window.addEventListener("keydown", key);
        window.addEventListener("resize", resize);
        window.addEventListener("hashchange", hashChange);

        return () => {
            window.removeEventListener("scroll", sync);
            window.removeEventListener("keydown", key);
            window.removeEventListener("resize", resize);
            window.removeEventListener("hashchange", hashChange);
        };
    }, []);

    const handleNavigation = (href) => {
        setActive(href);
        setOpen(false);
    };

    return (
        <header
            className={`nav luxe-navigation ${scrolled ? "nav-solid" : ""
                } ${open ? "nav-open" : ""}`}
        >
            <div className="nav-inner shell">

                {/* Animated Brand Logo */}

                <a
                    href="#home"
                    aria-label="Kolors Luxe home"
                    className="nav-brand"
                    onClick={() => handleNavigation("#home")}
                >
                    <video
                        className="brand-logo logo-video"
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        poster="/assets/option4-logo.png"
                        aria-hidden="true"
                    >
                        <source
                            src="/assets/02ee8a073cbf.webm"
                            type="video/webm"
                        />
                    </video>
                </a>

                {/* Navigation Links */}

                <nav
                    id="main-navigation"
                    aria-label="Main navigation"
                    className="luxe-nav-links"
                >
                    {navigation.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className={`luxe-nav-link ${active === item.href ? "is-active" : ""
                                }`}
                            aria-current={
                                active === item.href ? "location" : undefined
                            }
                            onClick={() => handleNavigation(item.href)}
                        >
                            <span>{item.label}</span>
                        </a>
                    ))}

                    {/* Mobile Consultation Button */}

                    <a
                        className="mobile-book"
                        href="#contact"
                        onClick={() => handleNavigation("#contact")}
                    >
                        <span>Book a Consultation</span>
                    </a>
                </nav>

                {/* Desktop Consultation Button */}

                <a
                    className="nav-book"
                    href="#contact"
                    onClick={() => handleNavigation("#contact")}
                >
                    <span>Book a Consultation</span>
                </a>

                {/* Mobile Menu Toggle */}

                <button
                    className="nav-toggle"
                    type="button"
                    aria-controls="main-navigation"
                    aria-expanded={open}
                    aria-label={open ? "Close menu" : "Open menu"}
                    onClick={() => setOpen((value) => !value)}
                >
                    <NavIcon
                        name={open ? "close" : "menu"}
                        size={24}
                    />
                </button>
            </div>

            {/* Mobile Menu Backdrop */}

            {open && (
                <div
                    className="luxe-nav-backdrop"
                    onClick={() => setOpen(false)}
                    aria-hidden="true"
                />
            )}
        </header>
    );
}
