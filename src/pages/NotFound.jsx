import { Lottie } from "lottie-react";
import animationData from "../assets/Lonely 404.json";

function NotFound() {
  return (
    <div className="not-found">
      <Lottie
        src={animationData}
        loop
        autoplay
        style={{ width: 400, height: 400 }}
      />
      <h2>Whoops!</h2>
      <p>Sidan hittades inte...💔</p>
    </div>
  );
}

export default NotFound;
