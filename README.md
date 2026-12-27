# Weather Application

A responsive Weather Application built using React, Vite, Material UI and the OpenWeatherMap API. It allows users to search for a city and view its current weather information.

## 1. Project Overview

The Weather Application fetches real-time weather information for a searched city using the OpenWeatherMap API.

## 2. Technologies Used

- React
- JavaScript
- Vite
- Material UI (MUI)
- CSS
- OpenWeatherMap REST API

## 3. Features

- Search weather by city name.
- Display current temperature.
- Show weather conditions.
- Display humidity and wind information.
- Handle invalid city names.
- Handle API errors and connection issues.
- Responsive user interface.

## 4. Project Structure

```text
weather-application/
├── public/
├── src/
│   ├── components/
│   │   └── SearchBox.jsx
│   ├── services/
│   │   └── weatherApi.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## 5. Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

2. Navigate to the project folder:

```bash
cd weather-application
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root and add your OpenWeatherMap API key:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

5. Start the development server:

```bash
npm run dev
```

6. Open the local URL displayed in the terminal.

## 6. Environment Variables

| Variable | Description |
|---|---|
| VITE_WEATHER_API_KEY | OpenWeatherMap API key |

Never upload your actual `.env` file or API key to GitHub.

## 7. API Used

OpenWeatherMap Current Weather API

https://openweathermap.org/api

## 8. Available Scripts

| Command | Description |
|---|---|
| npm run dev | Start development server |
| npm run build | Create production build |
| npm run lint | Run ESLint checks |
| npm run preview | Preview production build |

## 9. Error Handling

The application handles:
- Invalid city names.
- Invalid API keys.
- API request limits.
- Internet connection issues.
- Other API request failures.

## 10. Project Status

The application is developed and tested locally.

