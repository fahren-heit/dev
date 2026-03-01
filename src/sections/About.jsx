import { useEffect, useRef, useState } from 'react';
import './About.css';

const About = () => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    // observer.unobserve(entry.target); // Optional: stop observing once shown
                }
            },
            { threshold: 0.1 }
        );

        const currentSection = sectionRef.current;
        if (currentSection) {
            observer.observe(currentSection);
        }

        return () => {
            if (currentSection) {
                observer.unobserve(currentSection);
            }
        };
    }, []);

    return (
        <section id="about" className="about-section" ref={sectionRef}>
            <div className={`container about-container ${isVisible ? 'is-visible' : ''}`}>
                <div className="about-header delay-100">
                    <h2><span className="accent-slash">/</span> Hi! This is FahrenHeit.</h2>
                </div>

                <div className="about-content">
                    <div className="about-text glass delay-200">
                        <p className="lead-text">
                            I specialize in frontend development.
                        </p>
                        <p>
                            I will use AI to build your website. As a perfectionist, I will bring your expectations into reality.
                            You can trust my work. I won't deliver my service if you are not satisfied with it.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
