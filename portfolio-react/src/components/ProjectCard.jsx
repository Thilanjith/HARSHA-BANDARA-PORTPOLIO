export default function ProjectCard({ title, meta, desc, repo, live }) {
    return (
        <article className="card project-card reveal show">
            <h3>{title}</h3>
            <div className="meta">{meta}</div>
            <p>{desc}</p>
            <div className="project-links">
                {repo && <a className="btn" href={repo} target="_blank" rel="noreferrer">Repo</a>}
                {live && <a className="btn btn-primary" href={live} target="_blank" rel="noreferrer">Live</a>}
            </div>
        </article>
    );
}
