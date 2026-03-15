# YouTube Mood-Based Video Recommender

A full-stack web app that recommends YouTube videos based on your current mood. Type how you're feeling, and it analyzes the sentiment of your text to fetch relevant videos using the YouTube Data API.

## How It Works

1. User enters a text describing their mood
2. Backend analyzes the sentiment (happy / sad / relaxed)
3. App fetches matching YouTube videos and displays them

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- APIs: YouTube Data API v3
- Libraries: `sentiment`, `axios`, `cors`, `dotenv`

## Project Structure

```
├── Backend/
│   ├── routes/
│   │   └── mood.js       # Sentiment analysis + YouTube API call
│   ├── server.js         # Express server
│   ├── .env              # API key (not committed)
│   └── package.json
├── Frontend/
│   └── Youtube_Project/
│       ├── src/
│       │   └── App.jsx   # Main UI component
│       └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js installed
- A valid [YouTube Data API v3](https://console.cloud.google.com) key

### Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend` folder:

```
API_KEY=your_youtube_api_key_here
PORT=5000
```

Start the server:

```bash
npm run dev
```

### Frontend Setup

```bash
cd Frontend/Youtube_Project
npm install
npm run dev
```

Frontend runs at `http://localhost:5173` and connects to the backend at `http://localhost:5000`.

## Usage

1. Start both the backend and frontend servers
2. Open `http://localhost:5173` in your browser
3. Type how you're feeling in the input box and click **Predict**
4. Watch mood-matched YouTube videos appear

## License

MIT
