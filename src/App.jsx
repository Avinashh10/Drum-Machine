import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [volume, setVolume] = useState(1);
  const [display, setDisplay] = useState("");
  const [power, setPower] = useState(true);
  const [bank, setBank] = useState(1);

  // Define banks
  const bankOne = {
    Q: { src: "/sounds/Heater-1.mp3", name: "Heater 1" },
    W: { src: "/sounds/Heater-2.mp3", name: "Heater 2" },
    E: { src: "/sounds/Heater-3.mp3", name: "Heater 3" },
    A: { src: "/sounds/Heater-4_1.mp3", name: "Heater 4" },
    S: { src: "/sounds/Heater-6.mp3", name: "Heater 6" },
    D: { src: "/sounds/Cev_H2.mp3", name: "Cev H2" },
    Z: { src: "/sounds/Dsc_Oh.mp3", name: "Dsc Oh" },
    X: { src: "/sounds/Kick_n_Hat.mp3", name: "Kick n Hat" },
    C: { src: "/sounds/RP4_KICK_1.mp3", name: "Kick 1" },
  };

  const bankTwo = {
    Q: { src: "/sounds/Chord_1.mp3", name: "Chord 1" },
    W: { src: "/sounds/Chord_2.mp3", name: "Chord 2" },
    E: { src: "/sounds/Chord_3.mp3", name: "Chord 3" },
    A: { src: "/sounds/Give_us_a_light.mp3", name: "Light" },
    S: { src: "/sounds/Dry_Ohh.mp3", name: "Dry Ohh" },
    D: { src: "/sounds/Bld_H1.mp3", name: "Bld H1" },
    Z: { src: "/sounds/punchy_kick_1.mp3", name: "Punchy Kick" },
    X: { src: "/sounds/side_stick_1.mp3", name: "Side Stick" },
    C: { src: "/sounds/Brk_Snr.mp3", name: "Snare" },
  };

  const currentBank = bank === 1 ? bankOne : bankTwo;

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toUpperCase();
      playSound(key);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [volume, power, bank]);

  // Play sound
  const playSound = (key) => {
    if (!power) {
      setDisplay("Power Off");
      return;
    }

    const audio = document.getElementById(key);
    if (audio) {
      audio.currentTime = 0;
      audio.volume = volume;
      audio.play();
      setDisplay(audio.getAttribute("data-name"));
    }
  };

  return (
    <div id="drum-machine">
      <div className="container">
        {/* Pads */}
        <div className="pad-bank">
          {Object.keys(currentBank).map((key) => (
            <div key={key} className="item" onClick={() => playSound(key)}>
              {key}
              <audio
                id={key}
                src={currentBank[key].src}
                data-name={currentBank[key].name}
              ></audio>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="controls-container">
          {/* Power toggle */}
          <div className="control">
            <p>Power</p>
            <div className="select" onClick={() => setPower(!power)}>
              <div
                className="inner"
                style={{ float: power ? "right" : "left" }}
              ></div>
            </div>
          </div>

          {/* Display */}
          <p id="display">{display || "\u00A0"}</p>

          {/* Volume */}
          <div className="volume-slider">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => {
                setVolume(e.target.value);
                setDisplay("Volume: " + Math.round(e.target.value * 100));
              }}
              disabled={!power}
            />
          </div>

          {/* Bank toggle */}
          <div className="control">
            <p>Bank</p>
            <div
              className="select"
              onClick={() => {
                setBank(bank === 1 ? 2 : 1);
                setDisplay(`Bank ${bank === 1 ? 2 : 1}`);
              }}
            >
              <div
                className="inner"
                style={{ float: bank === 1 ? "left" : "right" }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
