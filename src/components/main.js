import './main.css';
import React from 'react';



export default function Main() {
    const projects = [
        { projectImg: '/booksky.png', name: "BookSky Project", link: "https://share.google/BtS5GyB6TR0jNCusY" },
        { projectImg: '/calculator.png', name: "Calculator Project", link: "https://share.google/BtS5GyB6TR0jNCusY" },
        { projectImg: '/voice.png', name: "Text to Voice converter Project", link: "https://share.google/BtS5GyB6TR0jNCusY" },
    ]
    const skills = [
        { programmingLanguages: "HTML, CSS, Javascript", frameworkAndLibraries: "React.js, Node.js, Express.js, Bootstrap and Tailwind CSS ", db: "MongoDB", vsersionControl: "Git", webTechnologies: "RESTful APIs" }
    ]
    return (
        <div className='main'>
            <img src='/sharmi.jpeg' width={120} height={120} style={{ borderRadius: "50%" }} />
            <h2 className='mt-5' style={{
                textAlign: "center", background: 'linear-gradient(135deg, rgb(255, 134, 96), rgb(154, 51, 255))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: "bold"
            }}>I'm not building for likes. I'm<br />
                building for legacy..!
            </h2>
            <p style={{ width: "70%", textAlign: "center" }} className='mt-3'>
                A frontend-focused full-stack developer crafting clean, responsive web apps using React, Redux, Bootstrap, and Node.js.
                I love turning ideas into beautiful, functional interfaces — and sharing what I learn along the way.
            </p>
            <div style={{ display: "flex", gap: "20px" }}>
                <a href='#contact'><button type='button' className='btn' style={{ borderRadius: "20px", border: "none", color: "black", backgroundColor: "white", padding: "10px 20px", fontWeight: "bold" }}>Get In Touch</button></a>
                <button type='button' className='btn' style={{ borderRadius: "20px", border: "none", color: "white", background: "transparent", border: "1px solid white", padding: "10px 20px", fontWeight: "bold" }}><a href='/Resume.pdf' download="Sharmila_Resume.pdf" style={{ textDecoration: "none", color: "white" }}>Download CV</a></button>
            </div>
            <div className='mb-5'>
                <p className='text-secondary mt-5 mb-4' style={{ fontWeight: "bolder", textAlign: "center" }}>EXPERIENCE WITH</p>
                <div style={{ display: "flex", gap: "20px" }}>
                    <img src='/javascript.png' width={25} height={25} alt='js'></img>
                    <img src='/nodejs.png' width={25} height={25} alt='nodejs'></img>
                    <img src='/html.png' width={25} height={25} alt='html'></img>
                    <img src='/css.png' width={25} height={25} alt='css'></img>
                    <img src='/reactjs.png' width={25} height={25} alt='reactjs'></img>
                </div>
            </div>
            <div id='projects'>
                <h4 style={{
                    textAlign: "center", background: 'linear-gradient(135deg, rgb(255, 134, 96), rgb(154, 51, 255))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontWeight: "bold"
                }} className='mb-2'>PROJECTS</h4>
                <p className='mb-4' style={{ textAlign: "center" }}>Here I'm showing some of the projects I've worked on: html,css,javascript.If you want to see the advanced projects using MERN stack just checkout my github.</p>
                <div style={{ display: "flex", flexDirection: "row", gap: "30px", flexWrap: "wrap", justifyContent: "center" }} className='projects'>
                    {
                        projects.map((e, i) => {
                            return (
                                <a href={e.link} target='_blank' style={{ textDecoration: "none", color: "white" }}>
                                    <div className='mt-1' style={{ backgroundColor: "#222222", padding: "20px", borderRadius: "10px", cursor: "pointer" }}>
                                        <img src={e.projectImg} width={320} height={200} className='img-fluid'></img>
                                        <p className='mt-1 mb-2 text-secondary' style={{ fontSize: "14px", fontWeight: "bold" }}>Click here to visit code</p>
                                        <h6 className='mb-0'>{e.name}</h6>
                                    </div>
                                </a>
                            )
                        })
                    }
                </div>
            </div>
            <div className='mt-5 mb-5' id='skills'>
                <h4 style={{
                    textAlign: "center", background: 'linear-gradient(135deg, rgb(255, 134, 96), rgb(154, 51, 255))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontWeight: "bold"
                }} className='mb-3'>SKILLS</h4>
                <div>
                    {
                        skills.map((e) =>
                            <div style={{boxShadow: "0 0 20px rgba(255, 255, 255, 0.2)", padding:"20px", borderRadius:"10px"}}>
                                <p className='text-secondary' style={{fontWeight:"bold"}}>Programming Skills :<span style={{color:"white", fontSize:"14px", fontWeight:"normal"}}> {e.programmingLanguages}</span></p>
                                <p className='text-secondary' style={{fontWeight:"bold"}}>FrameWorks and Libraries :<span style={{color:"white", fontSize:"14px", fontWeight:"normal"}}> {e.frameworkAndLibraries}</span></p>
                                <p className='text-secondary' style={{fontWeight:"bold"}}>Database :<span style={{color:"white", fontSize:"14px", fontWeight:"normal"}}> {e.db}</span></p>
                                <p className='text-secondary' style={{fontWeight:"bold"}}>Version Control :<span style={{color:"white", fontSize:"14px", fontWeight:"normal"}}> {e.vsersionControl}</span></p>
                                <p className='text-secondary' style={{fontWeight:"bold"}}>Web Technologies :<span style={{color:"white", fontSize:"14px", fontWeight:"normal"}}> {e.webTechnologies}</span></p>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    )
} 