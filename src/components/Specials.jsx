import { Link } from 'react-router-dom';
import Dish from './Dish';

const SPECIALS = [
  { id: 'greek-salad', type: 'salad', name: 'Greek Salad', price: '$12.99',
    text: 'Crispy lettuce, peppers, olives and our Chicago-style feta cheese, garnished with crunchy garlic and rosemary croutons.' },
  { id: 'bruschetta', type: 'bruschetta', name: 'Bruschetta', price: '$7.99',
    text: 'Grilled sourdough bread brushed with garlic, topped with ripe tomatoes and a drizzle of olive oil.' },
  { id: 'lemon-dessert', type: 'dessert', name: 'Lemon Dessert', price: '$6.50',
    text: "Grandma's recipe: a bright, creamy lemon tart made with fresh local lemons and a buttery crust." },
];

export default function Specials() {
  return (
    <section id="specials" className="specials" aria-labelledby="specials-title">
      <div className="container">
        <div className="section-head">
          <h2 id="specials-title">This Week's Specials!</h2>
          <Link to="/booking" className="btn btn-primary">Online Menu</Link>
        </div>
        <div className="card-grid">
          {SPECIALS.map((s) => (
            <article key={s.id} className="special-card">
              <div className="special-img"><Dish type={s.type} title={s.name} /></div>
              <div className="special-body">
                <header>
                  <h3>{s.name}</h3>
                  <span className="price">{s.price}</span>
                </header>
                <p>{s.text}</p>
                <Link to="/booking" className="card-link">Order or reserve a table</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
