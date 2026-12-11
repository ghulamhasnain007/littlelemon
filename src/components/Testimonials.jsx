const REVIEWS = [
  { id: 'ml', initials: 'ML', name: 'Maya L.', quote: 'The Greek salad tastes like a holiday. We booked in a minute and the table was ready when we arrived.' },
  { id: 'dm', initials: 'DM', name: 'David M.', quote: 'Our anniversary dinner was perfect. The staff remembered the occasion and the lemon dessert was a lovely surprise.' },
  { id: 'sj', initials: 'SJ', name: 'Sarah J.', quote: 'Honest, fresh Mediterranean food and a warm room. Our whole family left happy.' },
  { id: 'ta', initials: 'TA', name: 'Tariq A.', quote: 'Great for a business dinner: quiet enough to talk, and the bruschetta disappeared fast.' },
];

export default function Testimonials() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 id="testimonials-title" className="centered">What Our Guests Say</h2>
        <div className="review-grid">
          {REVIEWS.map((r) => (
            <article key={r.id} className="review-card">
              <p className="stars" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <img key={i} src="/assets/review-star.png" alt="" aria-hidden="true" />
                ))}
              </p>
              <footer>
                <span className="avatar" aria-hidden="true">{r.initials}</span>
                <strong>{r.name}</strong>
              </footer>
              <blockquote>{r.quote}</blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
