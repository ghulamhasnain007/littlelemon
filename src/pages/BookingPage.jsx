import { useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import { submitAPI } from '../api/mockAPI';

export default function BookingPage({ availableTimes, dispatch }) {
  const navigate = useNavigate();

  const submitForm = (formData) => {
    if (submitAPI(formData)) {
      navigate('/confirmed', { state: formData });
    }
  };

  return (
    <main id="main" className="booking-page">
      <section className="container" aria-labelledby="booking-title">
        <div className="booking-intro">
          <h1 id="booking-title">Reserve a Table</h1>
          <p>Select your preferred date, time, and party size below.</p>
        </div>
        <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
      </section>
    </main>
  );
}
