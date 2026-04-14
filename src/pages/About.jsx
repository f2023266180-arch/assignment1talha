import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

function About() {
  const stats = [
    { number: '2500', label: 'Travelled' },
    { number: '500', label: 'Places' },
    { number: '400', label: 'Guide' },
    { number: '20', label: 'Sport' },
  ]
  const points = ['Lorem ipsum dolor sit.', 'Lorem ipsum dolor sit.', 'Lorem ipsum dolor sit.', 'Lorem ipsum dolor sit.', 'Lorem ipsum dolor sit.', 'Lorem ipsum dolor sit.']

  return (
    <>
      <Navbar />
      <section className="about">
        <h1>About Us</h1>
        <hr className="red-line" />
        <p className="about-desc">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veniam pariatur, eum veritatis minima tempore laborum ad aspernatur quod itaque. Nostrum.</p>
        <div className="about-points">
          {points.map((p, i) => <p key={i}><span className="check">✓</span> {p}</p>)}
        </div>
        <div className="about-stats">
          {stats.map((s, i) => (
            <div key={i} className="stat">
              <h2>{s.number}</h2>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
        <div className="cta-banner">
          <p>What are you waiting for, reach us right now.</p>
          <Link to="/contact"><button>CONTACT US</button></Link>
        </div>
      </section>
      <Footer />
    </>
  )
}
export default About