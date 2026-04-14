import img1 from '../assets/travel-image1.jpg'
import img2 from '../assets/showcase-photo1.jpg'

function PlaceCards() {
  return (
    <section className="places">
      <div className="place-card">
        <img src={img1} alt="Deganvy UK" />
        <div className="place-info">
          <h2>DEGANVY, U.K</h2>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit incidunt nulla a corporis eveniet pariatur maiores, id quis, totam dolore praesentium facere consequatur rem, fuga minus! Rerum, dolorem praesentium. Nemo?</p>
          <button className="btn-outline-dark">MORE</button>
        </div>
      </div>
      <div className="place-card reverse">
        <div className="place-info">
          <h2>DESERT, EGYPT</h2>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maiores, amet ratione, quas laborum porro, explicabo vero ipsum laudantium nesciunt eos illum pariatur obcaecati fugiat asperiores nulla adipisci. Porro, atque itaque.</p>
          <button className="btn-outline-dark">MORE</button>
        </div>
        <img src={img2} alt="Desert Egypt" />
      </div>
    </section>
  )
}
export default PlaceCards