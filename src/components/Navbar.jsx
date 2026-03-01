import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ onContactClick }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'nav-scrolled glass' : ''} animate-entrance`}>
            <div className="container nav-container">

                {/* Placeholder for Logo - text fallback */}
                <div className="nav-brand">
                    <img src="/logo.png" alt="ƒahrenHeit Logo" className="nav-logo-img" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }} />
                    <span className="nav-logo-text" style={{ display: 'none' }}>ƒahrenHeit</span>
                </div>

                <div className={`nav-links ${mobileMenuOpen ? 'mobile-open glass' : ''}`}>
                    <a href="#home" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Home</a>
                    <a href="#about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>About</a>
                    <button className="nav-link contact-btn" onClick={() => { setMobileMenuOpen(false); onContactClick(); }}>Contact Me</button>
                </div>

                <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    <span className={`bar ${mobileMenuOpen ? 'bar-open' : ''}`}></span>
                    <span className={`bar ${mobileMenuOpen ? 'bar-open' : ''}`}></span>
                    <span className={`bar ${mobileMenuOpen ? 'bar-open' : ''}`}></span>
                </button>

            </div>
        </nav>
    );
};

export default Navbar;
