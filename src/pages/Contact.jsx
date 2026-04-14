import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import contactImg from '../assets/company-img.jpg' // actual company building image by Daniyal Saqib    

function Contact() {
  return (
    <>
      <Navbar />
      <section className="contact">
        <div className="contact-info">
          <div className="contact-item">
            <h3>📍 LOCATION</h3>
            <p>#2661 Janakpuri Colony, city name, town name</p>
          </div>
          <div className="contact-item">
            <h3>✉️ EMAIL</h3>
            <p>harshitvashisth@mycompany.com</p>
          </div>
          <div className="contact-item">
            <h3>📞 CALL</h3>
            <p>+910101010101</p>
          </div>
          <img src={contactImg} alt="Office" />
        </div>
        <div className="contact-form">
          <h2>Contact Us</h2>
          <hr className="red-line" />
          <p>Let us know your questions, suggestions and concerns by filling out the contact form below.</p>
          <input type="text" placeholder="Username*" />
          <input type="email" placeholder="Email*" />
          <input type="tel" placeholder="Phone*" />
          <textarea placeholder="Message*" rows="6"></textarea>
          <button className="btn-submit">SEND</button>
        </div>
      </section>
      <Footer />
    </>
  )
}
export default Contact