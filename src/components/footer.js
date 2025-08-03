import './footer.css'

export default function Footer() {
    return (
        <div className='footer' id='contact'>
            <h3 className='pb-2 pt-2' style={{
                textAlign: "center", background: 'linear-gradient(135deg, rgb(255, 134, 96), rgb(154, 51, 255))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: "bold"
            }}>Contact</h3>
            <p className='mb-0 pb-2' style={{ textAlign: "center" }}>
                👩‍💻 I'm Sharmi V R — MERN stack learner & frontend enthusiast.<br></br>
                🚀 Turning ideas into clean, functional web applications.
            </p>
            <div className="d-flex justify-content-center gap-4 pb-4 contacts">
                <a
                    href="mailto:sharmivemula@gmail.com"
                    className="text-decoration-none text-secondary"
                    target="_blank"
                >
                    📧 sharmivemula@gmail.com
                </a>
                <a
                    href="https://www.linkedin.com/in/sharmila-vr/"
                    className="text-decoration-none text-secondary"
                    target="_blank"
                >
                    🔗 LinkedIn
                </a>
                <a
                    href="https://github.com/iamsharmi21"
                    className="text-decoration-none text-secondary"
                    target="_blank"
                >
                    🐙 GitHub
                </a>
            </div>
        </div>
    )
}