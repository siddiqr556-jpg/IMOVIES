
import { useEffect } from "react";
import "./Intro.css";

function Intro({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="intro-screen">
      <div className="intro-glow"></div>

      <div className="intro-content">
        <div className="intro-letter">I</div>
        <h1 className="intro-name">IMOVIES</h1>
        <p className="intro-tagline">YOUR MOVIE. YOUR EXPERIENCE.</p>
      </div>
    </div>
  );
}

export default Intro;
