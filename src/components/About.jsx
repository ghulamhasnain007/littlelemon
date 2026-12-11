import Dish from './Dish';

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-copy">
          <h2 id="about-title">Little Lemon</h2>
          <h3>Chicago</h3>
          <p>
            Little Lemon was founded by brothers Mario and Adrian, who grew up cooking beside their
            grandmother in a small seaside town. Today they run the kitchen together, serving
            locally sourced Mediterranean cuisine with a modern twist.
          </p>
          <p>
            Our produce comes from farms around Chicago, and our menu changes with the seasons.
            Whether it is a quick dinner or a family celebration, we would love to host you.
          </p>
        </div>
        <div className="about-art" aria-hidden="true">
          <div className="about-tile tile-a">
            <span>Mario &amp; Adrian</span>
          </div>
          <div className="about-tile tile-b">
            <Dish type="bruschetta" />
            <span>Farm to table</span>
          </div>
        </div>
      </div>
    </section>
  );
}
