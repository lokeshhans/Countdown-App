import { useEffect, useRef, useState } from "react";
import "./countdown.css";
function Countdown() {
  const [target, setTarget] = useState("");
  const [diff, setDiff] = useState(0);
  const id = useRef(0);
  function handleTimer() {
    id.current = setInterval(() => {
      setDiff(new Date(target) - new Date());
    }, 1000);
  }
  useEffect(() => {
    if (diff < 0) {
      clearInterval(id.current);
    }
  }, [diff]);
  const  getDays = () => {
    return Math.floor(diff/(1000*60*60*24))   
  }

  const  getHours = () => {
    const daysmms = (diff%(1000*60*60*24))
    return Math.floor(daysmms/(1000*60*60))   
  }
   const  getMinute = () => {
    const hoursmms = (diff%(1000*60*60))

    return Math.floor(hoursmms/(1000*60))   
  }
   const  getSec = () => {
    const minutemms = (diff%(1000*60))
    return (
          Math.floor(minutemms/1000)
    )  
  }
  return (
    <>
      <div id="main">
        <h1>Countdown Timer App</h1>
        <div id="counddown-container">
          <input
            type="datetime-local"
            id="time-date"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
          />
          <button type="submit" id="button" onClick={handleTimer}>
            Start
          </button>
        </div>
        <div id="countdown-timer">
          <li>
            <span id="days">{getDays()}</span>Days
          </li>
          <li>
            <span id="hours">{getHours()}</span>Hours
          </li>
          <li>
            <span id="minutes">{getMinute()}</span>Minutes
          </li>
          <li>
            <span id="second">{getSec()}</span>Second
          </li>
        </div>
      </div>
    </>
  );
}

export default Countdown;
