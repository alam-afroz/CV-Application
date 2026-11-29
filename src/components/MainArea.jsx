import { useState } from "react";
import Field from "./Field";
import CV from "./CV";
import Button from "./Button";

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
    setPersonalInfo({ ...personalInfo, name: value.name });
  }

  function printCV() {
    print();
  }
  return (
    <main>
      <Field fieldName="personal-info" sendToMainArea={sendToMainArea}></Field>
      <Button
        text="Download"
        className="download-btn"
        handleClick={printCV}
      ></Button>
      <CV personalInfo={personalInfo}></CV>
    </main>
  );
}
