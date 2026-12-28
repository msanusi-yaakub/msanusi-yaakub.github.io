import { useEffect, useState } from "react";
import "./SquirrelPet.css";

/**
 * A tiny pixel-art squirrel that occasionally jumps while crossing the
 * bottom of the viewport. Place <SquirrelPet /> once near your app root.
 */
export default function SquirrelPet({
  size = 24,
  minJumpDelay = 1800,
  maxJumpDelay = 4200,
  travelDuration = 18,
  className = "",
}) {
  const [jumping, setJumping] = useState(false);

  useEffect(() => {
    let jumpTimer;
    let landTimer;
    let cancelled = false;

    const scheduleJump = () => {
      const delay =
        minJumpDelay + Math.random() * Math.max(0, maxJumpDelay - minJumpDelay);

      jumpTimer = window.setTimeout(() => {
        if (cancelled) return;
        setJumping(true);
        landTimer = window.setTimeout(() => {
          if (cancelled) return;
          setJumping(false);
          scheduleJump();
        }, 720);
      }, delay);
    };

    scheduleJump();
    return () => {
      cancelled = true;
      window.clearTimeout(jumpTimer);
      window.clearTimeout(landTimer);
    };
  }, [minJumpDelay, maxJumpDelay]);

  return (
    <div
      className={`squirrel-pet ${className}`}
      aria-hidden="true"
      style={{ "--squirrel-size": `${size}px`, "--travel-duration": `${travelDuration}s` }}
    >
      <div className={`squirrel-pet__sprite${jumping ? " is-jumping" : ""}`} />
    </div>
  );
}
