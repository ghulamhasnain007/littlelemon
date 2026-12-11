import { Link } from 'react-router-dom';
import Dish from './Dish';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family-owned Mediterranean restaurant, focused on traditional recipes served
            with a modern twist.
          </p>
          <Link to="/booking" className="btn btn-primary">Reserve a Table</Link>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Dish type="salad" />
        </div>
      </div>
    </section>
  );
}
