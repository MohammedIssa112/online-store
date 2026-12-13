import { useState } from "react";
import "./PopOver.css";
export default function App({ showAlert, setShowAlert, errortMsg }) {
  return (
    <>
      {showAlert && (
        <div className="overlay">
          <div className="alert-box">
            <h2>{errortMsg ? errortMsg : "submit success"}</h2>

            <button onClick={() => setShowAlert(false)}>OK</button>
          </div>
        </div>
      )}
    </>
  );
}
