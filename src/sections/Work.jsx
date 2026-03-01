import './Work.css';

const Work = () => {
    const projects = [
        {
            id: 1,
            title: 'Aura Protocol',
            role: 'Lead Frontend / Creative Developer',
            desc: 'A futuristic DeFi dashboard featuring real-time WebGL data visualizations and seamless micro-interactions.',
            tags: ['React', 'Three.js', 'Framer Motion']
        },
        {
            id: 2,
            title: 'Lumina Engine',
            role: 'Creator & Architect',
            desc: 'An open-source UI library designed for high-performance cinematic web applications.',
            tags: ['TypeScript', 'CSS/SCSS', 'Vite']
        },
        {
            id: 3,
            title: 'Studio Zero',
            role: 'Freelance Engineer',
            desc: 'Award-winning digital agency portfolio with custom WebGL shaders and fluid typography.',
            tags: ['Next.js', 'GSAP', 'WebGL']
        }
    ];

    return (
        <section id="work" className="work-section">
            <div className="container work-container">
                <div className="work-header animate-entrance">
                    <h2><span className="accent-slash">/</span> Selected Work</h2>
                    <p className="work-subtitle">A showcase of premium digital architecture.</p>
                </div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            className={`project-card glass animate-fade delay-${(index + 1) * 100}`}
                        >
                            <div className="project-image-placeholder">
                                {/* Simulated image container */}
                                <div className="placeholder-overlay"></div>
                                <span className="project-tag-number">0{project.id}</span>
                            </div>
                            <div className="project-info">
                                <h3 className="project-title">{project.title}</h3>
                                <div className="project-role">{project.role}</div>
                                <p className="project-desc">{project.desc}</p>
                                <div className="project-tags">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>
                                <button className="project-link">
                                    View Project <span className="arrow">→</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;
