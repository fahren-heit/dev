import './ContactPanel.css';

const ContactPanel = ({ isOpen, onClose }) => {
    return (
        <>
            <div className={`contact-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
            <div className={`contact-panel glass ${isOpen ? 'open' : ''}`}>
                <div className="contact-panel-header">
                    <h2>Let's Connect</h2>
                    <button className="close-btn" onClick={onClose}>×</button>
                </div>

                <div className="contact-platforms">
                    <a href="mailto:fahrenheit2662@gmail.com" className="platform-link">
                        <span className="platform-icon env-icon">✉</span>
                        <span className="platform-name">Gmail</span>
                        <span className="platform-meta">Drop an email</span>
                    </a>

                    <a href="https://www.instagram.com/fahrenheit.dev_/" target="_blank" rel="noreferrer" className="platform-link">
                        <span className="platform-icon ig-icon">ig</span>
                        <span className="platform-name">Instagram</span>
                        <span className="platform-meta">@fahrenheit.dev_</span>
                    </a>

                    <a href="https://www.facebook.com/profile.php?id=61558635806202" target="_blank" rel="noreferrer" className="platform-link">
                        <span className="platform-icon fb-icon">fb</span>
                        <span className="platform-name">Facebook</span>
                        <span className="platform-meta">Stay connected</span>
                    </a>
                </div>
            </div>
        </>
    );
};

export default ContactPanel;
