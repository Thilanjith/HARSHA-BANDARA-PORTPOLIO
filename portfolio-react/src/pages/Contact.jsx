export default function Contact() {
    function submit(e) {
        e.preventDefault();
        alert("Message sent. (Demo)");
        e.target.reset();
    }

    return (
        <section className="card hero-left reveal show">
            <div className="kicker"><span className="kicker-dot"></span> Contact</div>
            <h1>Send me a message</h1>
            <p>This is a demo form. You can connect it later.</p>

            <div className="card tile" style={{ marginTop: 14 }}>
                <form onSubmit={submit}>
                    <input className="input" placeholder="Your name" required />
                    <input className="input" type="email" placeholder="Your email" required />
                    <textarea placeholder="Your message" required />
                    <button className="btn btn-primary" type="submit">Send</button>
                </form>
            </div>
        </section>
    );
}
