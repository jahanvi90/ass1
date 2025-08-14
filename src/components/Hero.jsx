import './Hero.css'
import avatar from '../assets/profile.png'

export default function Hero(){
  return (
    <section className="hero" id="about">
      <div className="container hero-inner">
        <div>
          <div className="kicker">Welcome</div>
          <h1>I Have <span className="green">Creative Design</span> Experience</h1>
          <h3>I am <span className="green">WordPress Designer</span></h3>
          <p className="desc">
            A WordPress designer and data scientist who loves spending time in nature.
            I'm passionate about creating beautiful and functional websites, and I'm always
            learning new things about data science.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary">Click here</button>
            <a className="btn-link" href="#portfolio">View Portfolio →</a>
          </div>
        </div>
        <div className="hero-figure">
          <div className="hero-box">
            <div className="hero-img">
              <img src={avatar} alt="Profile" />
            </div>
          </div>
          <div className="hero-card"></div>
        </div>
      </div>
    </section>
  )
}
