import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./tips.css";


function Tips() {
  const tipsGroup = {
    diabetic: [
      {
        icon: "💧",
        title: "Drink Plenty of Water",
        text: "Drink 8–10 cups of water daily to stay hydrated and improve metabolism."
      },
      {
        icon: "💤",
        title: "Get Good Sleep",
        text: "Aim for 7–9 hours of sleep daily to improve body health and memory."
      },
      {
        icon: "❤️",
        title: "Avoid Stress",
        text: "Practice relaxation techniques such as meditation and deep breathing to reduce stress."
      },
      {
        icon: "🍫",
        title: "Reduce Sugars",
        text: "Lower your sugar intake to maintain a healthy weight and reduce health risks."
      }
    ],

    genetic: [
      {
        icon: "⚖️",
        title: "Weight Monitoring",
        text: "Maintain a healthy weight through a balanced diet and regular physical activity."
      },
      {
        icon: "🏃‍♀️",
        title: "Daily Walking",
        text: "Walk for 30 minutes a day to improve heart health and boost metabolism."
      },
      {
        icon: "🧘‍♂️",
        title: "Stress Management",
        text: "Practice relaxation techniques like meditation or deep breathing to reduce stress levels."
      },
      {
        icon: "🩺",
        title: "Regular Check-ups",
        text: "Visit your doctor regularly to monitor blood sugar and overall health."
      }
    ],

    normal: [
      {
        icon: "💧",
        title: "Stay Hydrated",
        text: "Drink enough water daily."
      },
      {
        icon: "🍎",
        title: "Healthy Eating",
        text: "Eat fruits and vegetables every day."
      },
      {
        icon: "😴",
        title: "Proper Sleep",
        text: "Sleep 7-8 hours every night."
      },
      {
        icon: "🚶‍♂️",
        title: "Daily Walk",
        text: "Walk at least 30 minutes every day to stay active."
      }
    ]
  };


  const [group, setGroup] = useState(null);

  return (
    <div className="tips-page">

      <h1 className="page-title">Health Tips</h1>

      <div className="tabs">
        <button onClick={() => setGroup("diabetic")}>General Tips</button>
        <button onClick={() => setGroup("genetic")}>Sport Tips</button>
        <button onClick={() => setGroup("normal")}>Prevention Tips</button>
      </div>

      {group && (
        <div className="tips-grid">
          {tipsGroup[group].map((tip, index) => (
            <div className="tip-card" key={index}>
              <div className="icon-circle">{tip.icon}</div>
              <h3>{tip.title}</h3>
              <p>{tip.text}</p>
            </div>
          ))}
        </div>
      )}

   <Link to="/">
        <button className="back">Back</button>
      </Link>

    </div>
  );
}

export default Tips;