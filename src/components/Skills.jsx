import './Skills.css'

export default function Skills(){
  const items=[
    {title:'Visual Design',desc:'Create clean interface design with unique & modern ideas.'},
    {title:'Design Prototype',desc:'Create advance design prototype with Figma/XD.'},
    {title:'UX Research',desc:'Create digital user products with updated ideas.'},
    {title:'Usability Testing',desc:'Run user tests and iterate quickly on feedback.'},
  ]
  return (
    <section className="section skills" id="skills">
      <div className="container grid">
        <div className="skill-left">
          <div className="badge">My Skills</div>
          <h2>Why Hire Me For Your Next <span className="green">Project?</span></h2>
          <p>
            I'm specialist in UI/UX Design. My passion is designing & solving problems
            through user experience and research.
          </p>
          <br/>
          <a className="btn btn-primary" href="#contact">Hire Me</a>
        </div>
        <div className="skill-right">
          {items.map((it,i)=> (
            <div className="skill-card" key={i}>
              <div className="badge" style={{marginBottom: 8}}>✔</div>
              <h4>{it.title}</h4>
              <p>{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
