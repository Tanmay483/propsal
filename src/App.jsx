import { useState } from "react";
import "./style.css";

export default function App() {
  const [started, setStarted] = useState(false);
  const [yes, setYes] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({});
  const [audio] = useState(new Audio("/Perfect.mp3"));

  const startExperience = () => {
    audio.loop = true;
    audio.volume = 0.5;
    audio.play();
    setStarted(true);
  };

  const handleNo = () => {
    setNoCount(prev => prev + 1);

    if (noCount >= 1) {
      moveNo();
    }
  };

  const moveNo = () => {
    if (noCount >= 3) {
      const safeTop = Math.random() * 50;   // top 0–50%
      const safeLeft = Math.random() * 70;  // left 0–70%

      setNoPos({
        position: "absolute",
        top: safeTop + "%",
        left: safeLeft + "%"
      });
    }
  };


  const messages = [
    "Even though miles are between us, my heart always chooses you 💖",
    "Hey… are you sure? 🥺",
    "I’m getting nervous now 😳",
    "Okay this option is no longer available 😈"
  ];

  /* ───────── TAP TO BEGIN SCREEN ───────── */
  if (!started) {
    return (
      <div className="overlay" onClick={startExperience}>
        <div className="overlay-content">
          <h1>💖 Tap anywhere 💖</h1>
          <p>(I have something special for you 😘)</p>
        </div>
      </div>

    );
  }

  /* ───────── MAIN CONTENT ───────── */
  return (
    <div className="container fade-in">
      <h1>💌 Happy Propose Day 💌</h1>

      {!yes ? (
        <>
          <p className="message">
            {messages[Math.min(noCount, messages.length - 1)]}
          </p>

          <div className="buttons">
            <button
              className="yes"
              style={{ transform: `scale(${1 + noCount * 0.3})` }}
              onClick={() => setYes(true)}
            >
              YES 💕
            </button>

            <button
              className="no"
              style={noPos}
              onClick={handleNo}
              onMouseEnter={moveNo}
              onTouchStart={moveNo}
            >
              NO 🙈
            </button>
          </div>
        </>
      ) : (
        <div className="success">
          <h2>🥰 YAYYYYY!!! 🥰</h2>
          <p className="proposal-text">
            💌 My Love, 💌

            {"\n\n"}I always wanted to propose to you in person, but for now, distance has other plans for us.
            {"\n\n"}Since this is our first Valentine week together, I chose this little alternate way — and I truly hope you don’t mind ❤️

            {"\n\n"}Even though we haven’t spent a lot of time together yet, every moment we have shared means so much to me.
            {"\n"}Our chats, our calls… they are honestly amazing 💕

            {"\n\n"}In such a short time, I’ve realized something very special — you are special to me.

            {"\n\n"}Somewhere along the way, without even realizing it, I got addicted to you 😌
            {"\n"}I find myself waiting for your messages, looking forward to our talks, and smiling because of you.

            {"\n\n"}This proposal was never meant to be like this…
            {"\n"}But because of the distance, this is the only way I can express my feelings right now.

            {"\n\n"}Please consider this a temporary proposal — until the day I finally meet you, look into your eyes, and ask you properly 💖

            {"\n\n"}I love you, Khushali ❤️
          </p>

          <p className="love">I love you ♾️</p>
        </div>
      )}
    </div>
  );
}
