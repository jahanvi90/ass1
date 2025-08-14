import './Header.css'

export default function Header(){
  return (
    <div className="header-wrap">
      <div className="container header">
        <div className="logo"><span className="mark">M</span>Design</div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="cv" href="#" download>Download CV</a>
      </div>
    </div>
  )
}
