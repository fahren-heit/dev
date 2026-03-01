import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container footer-container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h2 className="footer-logo">ƒahrenHeit</h2>
                        <p className="footer-tagline">Building digital experiences that matter.</p>
                    </div>
                    <div className="footer-links">
                        <div className="footer-link-group">
                            <a href="#home" className="footer-link">Home</a>
                            <a href="#about" className="footer-link">About</a>
                        </div>
                        <div className="footer-social">
                            <a href="https://www.facebook.com/profile.php?id=61558635806202" target="_blank" rel="noopener noreferrer" className="social-link">Facebook</a>
                            <a href="https://www.instagram.com/fahrenheit.dev_/" target="_blank" rel="noopener noreferrer" className="social-link">Instagram</a>
                            <a href="mailto:fahrenheit2662@gmail.com" className="social-link">Email</a>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} ƒahrenHeit. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
