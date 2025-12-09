import React, { useState } from "react";
import { Link } from "react-router-dom"; // ✅ لازم import Link
import "./Test.css";

function Test() {
  const [pregnancies, setPregnancies] = useState("");
  const [glucose, setGlucose] = useState("");
  const [bloodpressure, setBloodPressure] = useState("");
  const [skinthickness, setSkinThickness] = useState("");
  const [insulin, setInsulin] = useState("");
  const [bmi, setBmi] = useState("");
  const [diabeticpedigree, setDiabeticPedigree] = useState("");
  const [age, setAge] = useState("");
  const [result, setResult] = useState(null);

  const sendTest = async () => {
    if (
      pregnancies === "" ||
      glucose === "" ||
      bloodpressure === "" ||
      skinthickness === "" ||
      insulin === "" ||
      bmi === "" ||
      diabeticpedigree === "" ||
      age === ""
    ) {
      alert("⚠️ الرجاء إدخال جميع المعلومات.");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pregnancies: Number(pregnancies),
          glucose: Number(glucose),
          bloodpressure: Number(bloodpressure),
          skinthickness: Number(skinthickness),
          insulin: Number(insulin),
          bmi: Number(bmi),
          diabeticpedigree: Number(diabeticpedigree),
          age: Number(age)
        })
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Server Error");
    }
  };

  return (
    <div className="test-container">
      <h1>Diabetes Test</h1>

      <input type="number" placeholder="Pregnancies" value={pregnancies} onChange={(e) => setPregnancies(e.target.value)} />
      <input type="number" placeholder="Glucose" value={glucose} onChange={(e) => setGlucose(e.target.value)} />
      <input type="number" placeholder="Blood Pressure" value={bloodpressure} onChange={(e) => setBloodPressure(e.target.value)} />
      <input type="number" placeholder="Skin Thickness" value={skinthickness} onChange={(e) => setSkinThickness(e.target.value)} />
      <input type="number" placeholder="Insulin" value={insulin} onChange={(e) => setInsulin(e.target.value)} />
      <input type="number" placeholder="BMI" value={bmi} onChange={(e) => setBmi(e.target.value)} />
      <input type="number" placeholder="Diabetic Pedigree" value={diabeticpedigree} onChange={(e) => setDiabeticPedigree(e.target.value)} />
      <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />

      <button onClick={sendTest}>Send</button>

      {result && (
        <div className="result">
          <h3>{result.status}</h3>
          <p>Risk: {result.risk}%</p>
          <p>{result.note}</p>
        </div>
      )}

      {/* زر Back */}
      <Link to="/">
        <button className="back-btn">Back</button>
      </Link>
    </div>
  );
}

export default Test;