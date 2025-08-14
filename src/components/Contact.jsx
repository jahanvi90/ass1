import './Contact.css'

export default function Contact(){
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <h2 className="section-title">Let's Discuss Your <span className="green">Project?</span></h2>
        <p className="section-sub">Let's make something new, different and more meaningful or make things more visual or conceptual.</p>
        <div className="grid" style={{marginTop:24}}>
          <div className="contact-info">
            <div className="info-card">
              <div className="icon">📞</div>
              <div>
                <div className="name"><b>Call me</b></div>
                <div className="muted">+92 300 000000</div>
              </div>
            </div>
            <div className="info-card">
              <div className="icon">✉️</div>
              <div>
                <div className="name"><b>Mail me</b></div>
                <div className="muted">probes.eh@gmail.com</div>
              </div>
            </div>
            <div className="info-card">
              <div className="icon">📍</div>
              <div>
                <div className="name"><b>Address</b></div>
                <div className="muted">Air Line H# - Islamabad</div>
              </div>
            </div>
          </div>
          <form className="form" onSubmit={(e)=>e.preventDefault()}>
            <div className="row">
              <input type="text" placeholder="Full Name"/>
              <input type="email" placeholder="Your email"/>
            </div>
            <div className="row">
              <input type="text" placeholder="Phone Number"/>
              <input type="text" placeholder="Budget"/>
            </div>
            <textarea placeholder="Message"></textarea>
            <button className="btn btn-primary">Submit Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}
