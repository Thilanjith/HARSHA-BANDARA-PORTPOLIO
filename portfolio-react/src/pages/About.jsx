export default function About() {
    return (
        <section className="card hero-left reveal show">
            <div className="kicker"><span className="kicker-dot"></span> About</div>
            <h1>Hi, I’m Harsha.</h1>
            <p>I’m an ICT student who likes building clean, responsive websites.</p>

            <h3 className="section-title">Skills</h3>
            <div className="grid grid-3">
                <div className="card tile"><h3>Front-end</h3><p>HTML, CSS, JS</p></div>
                <div className="card tile"><h3>Tools</h3><p>Git, GitHub</p></div>
                <div className="card tile"><h3>Learning</h3><p>React, APIs</p></div>
            </div>
        </section>
    );
}
