import './Footer.css'

export default function Footer(){
  return (
    <footer>
      <div className="container foot">
        <div>©2023 All Right Reserved.</div>
        <div>Designed by Aboe Kesug</div>
        <div style={{display:'flex', gap:8}}>
          <a href="#">🐦</a>
          <a href="#">💼</a>
          <a href="#">📷</a>
        </div>
      </div>
    </footer>
  )
}
