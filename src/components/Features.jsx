function Features() {
  const features = [
    { icon: '🏕️', title: 'Adventure', desc: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus, quia. Corporis dolores ipsa a veniam molestias beatae, fuga ex laboriosam.' },
    { icon: '💲', title: 'Less Price', desc: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus, quia. Corporis dolores ipsa a veniam molestias beatae, fuga ex laboriosam.', highlight: true },
    { icon: '⭐', title: 'Experience', desc: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus, quia. Corporis dolores ipsa a veniam molestias beatae, fuga ex laboriosam.' },
  ]
  return (
    <section className="features">
      {features.map((f, i) => (
        <div key={i} className={`feature-card ${f.highlight ? 'highlight' : ''}`}>
          <span className="feature-icon">{f.icon}</span>
          <h3>{f.title}</h3>
          <p>{f.desc}</p>
        </div>
      ))}
    </section>
  )
}
export default Features