import './Stats.css'

export default function Stats(){
  const data=[
    {value:'2+', label:'Satisfied Clients'},
    {value:'6+', label:'Projects Completed'},
    {value:'3+', label:'Reviews Given'},
  ]
  return (
    <section className="stats">
      <div className="container grid">
        {data.map((s,i)=>(
          <div className="stat" key={i}>
            <h3>{s.value}</h3>
            <p>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
