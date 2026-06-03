import { useState, useEffect } from "react";
import { format } from "date-fns";

function DigitalClock() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <h1 className="clock-title">Productivity Dashboard</h1>

      <div className="clock-card">
        <h2 className="time">
          {format(currentTime, "hh:mm:ss a")}
        </h2>

        <p className="date">
          {format(currentTime, "EEEE, MMMM dd, yyyy")}
        </p>
      </div>
    </div>
  );
}

export default DigitalClock;