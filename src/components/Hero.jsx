import heroBg from '../assets/header-image.jpg' 

function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="hero-content">
        <h1>TRAVEL THE WORLD</h1>
        <p>TRAVEL THE WORLD, EXPERIENCE THE GREATENESS, IT'S THE BEST GIFT GIVEN BY NATURE</p>
        <button className="btn-outline">EXPLORE PLACES</button>
      </div>
    </section>
  )
}
export default Hero