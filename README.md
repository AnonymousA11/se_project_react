# WTWR (What to Wear?)

WTWR is a weather-aware clothing app. It uses your local weather to recommend what to wear and lets you manage a personal collection of clothing items.

## Features

- View local weather and switch between Fahrenheit and Celsius.
- See clothing recommendations based on the current weather.
- Add and delete clothing items.
- Browse the clothing collection on the profile page.

## Technologies

- React 18
- React Router
- Vite
- JavaScript and CSS
- OpenWeatherMap API for weather data
- JSON Server for the clothing-items API

## Getting started

### Prerequisites

- Node.js and npm
- An OpenWeatherMap API key

### Install and run

1. Install dependencies:

   ```sh
   npm install
   ```

2. Configure your OpenWeatherMap API key as `apiKey` in `src/utils/constants.js`. Do not commit private API keys.

3. Start the JSON Server backend in a terminal:

   ```sh
   npx json-server db.json --port 3001
   ```

   The frontend expects the backend at `http://localhost:3001` and reads clothing items from the `/items` endpoint.

4. In a separate terminal, start the Vite development server:

   ```sh
   npm run dev
   ```

5. Open the local URL printed by Vite. Allow location access in your browser for local weather information.

## Scripts

```sh
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Project pitch

[Watch the Loom project pitch](https://www.loom.com/share/a06da229106c4dac816b17afba25166f).
