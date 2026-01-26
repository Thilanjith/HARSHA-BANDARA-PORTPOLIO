export default function Home() {
    return (
        <>
            <section className="hero">
                <div className="card hero-left reveal show">
                    <div className="kicker"><span className="kicker-dot"></span> ICT Student • Programmer</div>
                    <h1>Build fast, clean websites that look good on any screen.</h1>
                    <p>I focus on responsive UI, simple UX, and strong front-end basics.</p>

                    <div className="hero-cta">
                        <a className="btn btn-primary" href="/projects">See my projects</a>
                        <a className="btn" href="/contact">Contact me</a>
                    </div>

                    <div className="grid grid-3">
                        <div className="card tile"><h3>Skills</h3><p>HTML, CSS, JavaScript, Git</p></div>
                        <div className="card tile"><h3>Focus</h3><p>Responsive UI, clean UX</p></div>
                        <div className="card tile"><h3>Next</h3><p>React + deployment</p></div>
                    </div>
                </div>

                <aside className="card hero-right reveal show">
                    <div className="profile">
                        <img src="https://placehold.co/300x300" alt="Profile" />
                        <h2>Harsha</h2>
                        <small>Front-end Developer</small>
                    </div>

                    <div className="card tile">
                        <h3>Quick links</h3>
                        <p className="meta">Add your real links later.</p>
                        <div className="project-links">
                            <a className="btn" href="#">GitHub</a>
                            <a className="btn" href="#">LinkedIn</a>
                            <a className="btn" href="/contact">Email</a>
                        </div>
                    </div>
                </aside>
            </section>
        </>
    );
}
