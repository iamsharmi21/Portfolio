import './navbar.css'

export default function Navbar() {
    return (
        <div className="container-fluid navbar">
            <div className="sharmi-sign">
                Sharmi
            </div>
            <div>
                <ul style={{listStyle:"none", display:"flex", gap:"25px", marginBottom:"0px"}}>
                    <li className='list-style'><a href='#' style={{textDecoration:"none", color:"white"}}>Home</a></li>
                    <li className='list-style'><a href='#projects' style={{textDecoration:"none", color:"white"}}>Projects</a></li>
                    <li className='list-style'><a href='#skills' style={{textDecoration:"none", color:"white"}}>Skills</a></li>
                    <li className='list-style'><a href='#contact' style={{textDecoration:"none", color:"white"}}>Contact</a></li>
                </ul>
            </div>
        </div>
    )
}