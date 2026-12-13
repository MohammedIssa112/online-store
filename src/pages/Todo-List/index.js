import "./style.css";
import Reducer from "../../Component/Reducer/Reducer";
import Popover from "../../Component/PopOver/PopOver";
import { useState } from "react";
export default function TodoList() {
  const [showAlert, setShowAlert] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    phoneNumber: "",
    age: "",
    isEmploee: false,
  });
  const enapleSubmit =
    form.name.trim() && form.phoneNumber.trim() && form.age.trim();
  const handelSubmit = (e) => {
    console.log(form);
    e.preventDefault();
    const age = Number(form.age);
    const ageCheck = age < 40 && age > 17;
    const phoneCheck = form.phoneNumber.length === 10;

    if (!ageCheck && !phoneCheck) {
      setShowAlert(true);
      setErrorMsg("phone number is not valid and age is not allowed");
    } else if (!phoneCheck) {
      setShowAlert(true);
      setErrorMsg("phone number is not valid");
    } else if (!ageCheck) {
      setShowAlert(true);
      setErrorMsg("age is not allowed");
    } else {
      setForm({
        name: "",
        phoneNumber: "",
        age: "",
        isEmploee: false,
      });
    }
  };
  const handelInput = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  return (
    <div className="container">
      <h2>Requesting a Loan</h2>
      <form onSubmit={handelSubmit}>
        <input
          onChange={handelInput}
          value={form.name}
          type="text"
          placeholder="Name"
          name="name"
        />

        <input
          onChange={handelInput}
          value={form.phoneNumber}
          type="number"
          placeholder="Phone Number"
          name="phoneNumber"
        />
        <input
          onChange={handelInput}
          value={form.age}
          type="number"
          placeholder="Age"
          name="age"
        />
        <label htmlFor="checkbox">are you employee?</label>
        <input
          onChange={(e) => {
            setForm({ ...form, isEmploee: e.target.checked });
          }}
          checked={form.isEmploee}
          type="checkbox"
          id="checkbox"
        />
        <button
          style={{
            background: enapleSubmit ? "red" : "gray",
            color: "white",
            cursor: enapleSubmit ? "pointer" : "",
          }}
          disabled={!enapleSubmit}
          type="submit"
        >
          Submit
        </button>
      </form>
      {
        <Popover
          showAlert={showAlert}
          setShowAlert={setShowAlert}
          errortMsg={errorMsg}
        />
      }
    </div>
  );
}
