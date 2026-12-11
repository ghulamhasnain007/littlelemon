import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from './BookingForm';
import { initializeTimes, updateTimes } from '../App';
import { fetchAPI, submitAPI, todayString } from '../api/mockAPI';

const TIMES = ['17:00', '18:30', '20:00'];

const setup = (props = {}) => {
  const submitForm = jest.fn();
  const dispatch = jest.fn();
  render(<BookingForm availableTimes={TIMES} dispatch={dispatch} submitForm={submitForm} {...props} />);
  return { submitForm, dispatch };
};

describe('BookingForm rendering', () => {
  test('renders all static labels', () => {
    setup();
    expect(screen.getByLabelText('Full Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Choose date')).toBeInTheDocument();
    expect(screen.getByLabelText('Choose time')).toBeInTheDocument();
    expect(screen.getByLabelText('Number of guests')).toBeInTheDocument();
    expect(screen.getByLabelText('Occasion')).toBeInTheDocument();
  });

  test('lists the available times and occasions as options', () => {
    setup();
    TIMES.forEach((t) => expect(screen.getByRole('option', { name: t })).toBeInTheDocument());
    ['Birthday', 'Anniversary', 'Business', 'Casual Dining'].forEach((o) =>
      expect(screen.getByRole('option', { name: o })).toBeInTheDocument()
    );
  });
});

describe('HTML5 validation attributes', () => {
  test('applies required, min and max constraints', () => {
    setup();
    const guests = screen.getByLabelText('Number of guests');
    expect(guests).toHaveAttribute('min', '1');
    expect(guests).toHaveAttribute('max', '10');
    expect(guests).toBeRequired();
    expect(screen.getByLabelText('Full Name')).toHaveAttribute('minLength', '2');
    expect(screen.getByLabelText('Full Name')).toBeRequired();
    expect(screen.getByLabelText('Choose date')).toHaveAttribute('min', todayString());
    expect(screen.getByLabelText('Choose date')).toBeRequired();
    expect(screen.getByLabelText('Choose time')).toBeRequired();
    expect(screen.getByLabelText('Occasion')).toBeRequired();
  });
});

describe('reducer helpers', () => {
  test('initializeTimes returns a non-empty array of time strings', () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
    times.forEach((t) => expect(t).toMatch(/^\d{2}:(00|30)$/));
  });

  test('updateTimes returns the times for the given date', () => {
    const result = updateTimes(['17:00'], { type: 'UPDATE_TIMES', date: '2030-06-15' });
    expect(result).toEqual(fetchAPI('2030-06-15'));
    expect(result.length).toBeGreaterThan(0);
  });

  test('updateTimes keeps the same state for unknown actions', () => {
    const state = ['17:00'];
    expect(updateTimes(state, { type: 'SOMETHING_ELSE' })).toBe(state);
  });
});

describe('mock API', () => {
  test('fetchAPI is deterministic and stays within 17:00 to 23:30', () => {
    const a = fetchAPI('2030-01-02');
    expect(fetchAPI('2030-01-02')).toEqual(a);
    a.forEach((t) => {
      expect(t >= '17:00' && t <= '23:30').toBe(true);
    });
  });

  test('submitAPI accepts valid bookings and rejects invalid ones', () => {
    const ok = { name: 'Ana', date: '2030-01-02', time: '17:00', guests: 4, occasion: 'Birthday' };
    expect(submitAPI(ok)).toBe(true);
    expect(submitAPI({ ...ok, guests: 11 })).toBe(false);
    expect(submitAPI({ ...ok, name: '' })).toBe(false);
    expect(submitAPI(null)).toBe(false);
  });
});

describe('form behavior', () => {
  test('submit button is disabled while the form is invalid', () => {
    setup();
    expect(screen.getByRole('button', { name: /on click/i })).toBeDisabled();
  });

  test('shows an accessible error for an invalid guest count', () => {
    setup();
    const guests = screen.getByLabelText('Number of guests');
    fireEvent.change(guests, { target: { value: '12' } });
    fireEvent.blur(guests);
    expect(screen.getByRole('alert')).toHaveTextContent(/1 to 10/i);
    expect(guests).toHaveAttribute('aria-invalid', 'true');
  });

  test('dispatches UPDATE_TIMES when the date changes', () => {
    const { dispatch } = setup();
    fireEvent.change(screen.getByLabelText('Choose date'), { target: { value: '2099-12-20' } });
    expect(dispatch).toHaveBeenCalledWith({ type: 'UPDATE_TIMES', date: '2099-12-20' });
  });

  test('enables the button and calls submitForm with valid data', () => {
    const { submitForm } = setup();
    fireEvent.change(screen.getByLabelText('Full Name'), { target: { value: 'Maya Lopez' } });
    fireEvent.change(screen.getByLabelText('Choose date'), { target: { value: '2099-12-20' } });
    fireEvent.change(screen.getByLabelText('Choose time'), { target: { value: '18:30' } });
    fireEvent.change(screen.getByLabelText('Number of guests'), { target: { value: '4' } });
    fireEvent.change(screen.getByLabelText('Occasion'), { target: { value: 'Anniversary' } });

    const button = screen.getByRole('button', { name: /on click/i });
    expect(button).toBeEnabled();
    fireEvent.click(button);

    expect(submitForm).toHaveBeenCalledTimes(1);
    expect(submitForm).toHaveBeenCalledWith({
      name: 'Maya Lopez',
      date: '2099-12-20',
      time: '18:30',
      guests: 4,
      occasion: 'Anniversary',
    });
  });
});
