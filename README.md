# Little Lemon Table Reservation App

React 18 + react-router-dom v6 + plain CSS. Built for the Meta Front-End Developer Capstone.

## Run

```bash
npm install
npm start                      # http://localhost:3000
npm test -- --watchAll=false   # Jest + React Testing Library
npm run build
```

## Structure

- `src/api/mockAPI.js`: `fetchAPI(date)` (deterministic seeded slots, 17:00 to 23:30) and `submitAPI(formData)`
- `src/App.js`: routes plus exported `initializeTimes()` and `updateTimes(state, action)` for `useReducer`
- `src/components/BookingForm.jsx`: accessible, validated booking form
- `src/pages`: `HomePage` (`/`), `BookingPage` (`/booking`), `ConfirmedBooking` (`/confirmed`)
- `src/components/BookingForm.test.js`: unit tests

Food and logo artwork are inline SVG, so the app needs no image assets. Fonts load from Google Fonts.
