import ProjectCard from "../components/ProjectCard.jsx";

export default function Projects() {
    const items = [
        { title: "Portfolio Website", meta: "React", desc: "Modern portfolio with dark mode.", repo: "#", live: "#" },
        { title: "To-Do App", meta: "JavaScript", desc: "Tasks with local storage.", repo: "#", live: "#" },
        { title: "API Dashboard", meta: "Fetch", desc: "Cards and data from an API.", repo: "#", live: "#" },
    ];

    return (
        <>
            <section className="card hero-left reveal show">
                <div className="kicker"><span className="kicker-dot"></span> Projects</div>
                <h1>Stuff I built</h1>
                <p>Replace repo/live links with your real ones.</p>
            </section>

            <section className="projects" style={{ marginTop: 18 }}>
                {items.map((p) => <ProjectCard key={p.title} {...p} />)}
            </section>
        </>
    );
}
