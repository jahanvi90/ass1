import './Reviews.css'
import avatar from '../assets/avatar-sm.png'

export default function Reviews(){
  const items=[
    {name:'Amir Uddin',role:'UX Designer',text:'We will also facilitate the business marketing of these products with our SEO experts so they become a ready to use website & help sell product from company.'},
    {name:'Sara',role:'UI Designer',text:'We will also facilitate the business marketing of these products with our SEO experts so they become a ready to use website & help sell product from company.'},
    {name:'Alina',role:'Graphic Designer',text:'We will also facilitate the business marketing of these products with our SEO experts so they become a ready to use website & help sell product from company.'},
  ]
  return (
    <section className="section reviews" id="testimonials">
      <div className="container">
        <h2 className="section-title">Our Customer Say Something <span className="green">About Us</span></h2>
        <div className="grid" style={{marginTop: 24}}>
          {items.map((it,i)=> (
            <div className="review" key={i}>
              <div className="head">
                <img src={avatar} alt="avatar" width="44" height="44" style={{borderRadius:'50%'}}/>
                <div>
                  <div className="name">{it.name}</div>
                  <div className="role">{it.role}</div>
                </div>
              </div>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
