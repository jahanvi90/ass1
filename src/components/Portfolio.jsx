import './Portfolio.css'
import p1 from '../assets/p1.png'
import p2 from '../assets/p2.png'
import p3 from '../assets/p3.png'
import p4 from '../assets/p4.png'
import p5 from '../assets/p5.png'
import p6 from '../assets/p6.png'

export default function Portfolio(){
  const thumbs=[p1,p2,p3,p4,p5,p6]
  return (
    <section className="section portfolio" id="portfolio">
      <div className="container grid">
        <div>
          <div className="badge">Portfolio</div>
          <h3>My Creative Works</h3>
          <h3>Latest <span className="green">Project</span></h3>
          <p>I have selected and mentioned here some of my latest projects to share with you.</p>
          <br/>
          <a className="btn btn-primary" href="#">Show More</a>
        </div>
        <div className="thumbs">
          {thumbs.map((t,i)=> <div className="thumb" key={i}><img src={t} alt={"work-"+i}/></div>)}
        </div>
      </div>
    </section>
  )
}
