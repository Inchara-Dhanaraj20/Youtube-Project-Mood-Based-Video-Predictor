import { useState } from "react";
import axios from "axios";
import "./App.css";
function App() {
  const [text, setText] = useState("");
  const [videos, setVideos] = useState([]);

  const getVideos = async () => {
    const res = await axios.post(
      "http://localhost:5000/mood",
      { text: text }
    );

    setVideos(res.data);
  };

  return (
    <div className="app">
      <h1>Mood based recommender</h1>

      <input
        placeholder="How is your mood?"
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={getVideos}>
        Predict
      </button>

      <div className="videos">
        {videos.map((v) => (
          <iframe
            key={v.id.videoId}
            width="640"
            height="360"
            src={`https://www.youtube.com/embed/${v.id.videoId}`}
            title="video"
          />
        ))}
      </div>
    </div>
  );
}

export default App;