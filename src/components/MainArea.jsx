import { useState } from "react";
import Field from "./Field";
import CV from "./CV";
import Button from "./Button";
import "../styles/MainArea.css";

export default function MainArea() {
  const [personalInfo, setPersonalInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    github: "",
    occupation: "",
  });

  function sendToMainArea(value) {
    setPersonalInfo(value);
  }
  console.log(personalInfo);
  function printCV() {
    print();
  }
  return (
    <main>
      <div className="field-area">
        <Field
          fieldName="personal-info"
          sendToMainArea={sendToMainArea}
          title="Personal Details"
          titleClassName="personal-details"
        ></Field>
        <Field
          fieldName="personal-info"
          sendToMainArea={sendToMainArea}
          title="Personal Details"
          titleClassName="personal-details"
        ></Field>
      </div>

      <Button
        text="Download"
        className="download-btn"
        handleClick={printCV}
      ></Button>

      <CV personalInfo={personalInfo}></CV>
    </main>
  );
}
