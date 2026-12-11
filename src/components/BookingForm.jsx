import { useEffect, useState } from 'react';
import { todayString } from '../api/mockAPI';

export const OCCASIONS = ['Birthday', 'Anniversary', 'Business', 'Casual Dining'];

const validate = (values, availableTimes, today) => {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Enter your full name (at least 2 characters).';
  }
  if (!values.date) {
    errors.date = 'Choose a date.';
  } else if (values.date < today) {
    errors.date = 'Choose today or a future date.';
  }
  if (!values.time || !availableTimes.includes(values.time)) {
    errors.time = 'Choose an available time.';
  }
  const guests = Number(values.guests);
  if (values.guests === '' || !Number.isInteger(guests) || guests < 1 || guests > 10) {
    errors.guests = 'Enter a whole number of guests from 1 to 10.';
  }
  if (!OCCASIONS.includes(values.occasion)) {
    errors.occasion = 'Choose an occasion.';
  }
  return errors;
};

export default function BookingForm({ availableTimes = [], dispatch = () => {}, submitForm = () => {} }) {
  const today = todayString();
  const [values, setValues] = useState({
    name: '',
    date: today,
    time: availableTimes[0] || '',
    guests: 2,
    occasion: OCCASIONS[0],
  });
  const [touched, setTouched] = useState({});

  // When the available times change (new date), keep the selected time valid.
  useEffect(() => {
    setValues((v) =>
      availableTimes.includes(v.time) ? v : { ...v, time: availableTimes[0] || '' }
    );
  }, [availableTimes]);

  const errors = validate(values, availableTimes, today);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (name === 'date' && value) {
      dispatch({ type: 'UPDATE_TIMES', date: value });
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, date: true, time: true, guests: true, occasion: true });
    if (!isValid) return;
    submitForm({ ...values, name: values.name.trim(), guests: Number(values.guests) });
  };

  const fieldProps = (field) => ({
    name: field,
    value: values[field],
    onChange: handleChange,
    onBlur: handleBlur,
    required: true,
    'aria-invalid': touched[field] && errors[field] ? 'true' : 'false',
    'aria-describedby': touched[field] && errors[field] ? `${field}-error` : undefined,
  });

  const error = (field) =>
    touched[field] && errors[field] ? (
      <p id={`${field}-error`} className="field-error" role="alert">{errors[field]}</p>
    ) : null;

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-label="Table reservation">
      <div className="form-field">
        <label htmlFor="res-name" className="required">Full Name</label>
        <input id="res-name" type="text" minLength={2} placeholder="Enter your full name" autoComplete="name" {...fieldProps('name')} />
        {error('name')}
      </div>

      <div className="form-field">
        <label htmlFor="res-date" className="required">Choose date</label>
        <input id="res-date" type="date" min={today} {...fieldProps('date')} />
        {error('date')}
      </div>

      <div className="form-field">
        <label htmlFor="res-time" className="required">Choose time</label>
        <select id="res-time" {...fieldProps('time')}>
          {availableTimes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        {error('time')}
      </div>

      <div className="form-field">
        <label htmlFor="guests" className="required">Number of guests</label>
        <input id="guests" type="number" min="1" max="10" step="1" placeholder="2" {...fieldProps('guests')} />
        {error('guests')}
      </div>

      <div className="form-field">
        <label htmlFor="occasion" className="required">Occasion</label>
        <select id="occasion" {...fieldProps('occasion')}>
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        {error('occasion')}
      </div>

      <button type="submit" className="btn btn-primary btn-block" aria-label="On Click" disabled={!isValid}>
        Make Your Reservation
      </button>
    </form>
  );
}
