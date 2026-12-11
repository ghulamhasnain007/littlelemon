import { Link, useLocation } from 'react-router-dom';

export default function ConfirmedBooking() {
  const { state } = useLocation();

  if (!state) {
    return (
      <main id="main" className="booking-page">
        <section className="container confirm-card" aria-labelledby="no-booking-title">
          <h1 id="no-booking-title">No booking found</h1>
          <p>Start a reservation and your confirmation will appear here.</p>
          <Link to="/booking" className="btn btn-primary">Reserve a Table</Link>
        </section>
      </main>
    );
  }

  return (
    <main id="main" className="booking-page">
      <section className="container confirm-card" aria-labelledby="confirmed-title">
        <div className="check" aria-hidden="true">✓</div>
        <h1 id="confirmed-title">Booking Confirmed!</h1>
        <p>Thank you, {state.name}! Your table reservation has been confirmed.</p>
        <dl className="confirm-details">
          <div><dt>Date:</dt><dd>{state.date}</dd></div>
          <div><dt>Time:</dt><dd>{state.time}</dd></div>
          <div><dt>Guests:</dt><dd>{state.guests}</dd></div>
          <div><dt>Occasion:</dt><dd>{state.occasion}</dd></div>
        </dl>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </section>
    </main>
  );
}
