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

  const [skills, setSkills] = useState({
    skill1: "",
    skill2: "",
    skill3: "",
    skill4: "",
  });

  const [summary, setSummary] = useState({
    summary: "",
  });

  const [experience, setExperience] = useState({
    experience1: {
      position: "",
      company: "",
      responsibility1: "",
      responsibility: {
        responsibility2: "",
      },
      join: null,
      end: null,
      current: null,
    },
  });
  const [isOpen, setIsOpen] = useState(null);

  function sendToMainArea(value) {
    setPersonalInfo(value);
  }
  function sendSkillsToMainArea(skills) {
    setSkills(skills);
  }
  function sendSummaryToMainArea(summary) {
    setSummary(summary);
    console.log(summary);
  }
  function sendExperienceToMainArea(experience) {
    setExperience(experience);
  }
  console.log(experience, "main");
  function handleOpen(fieldName) {
    setIsOpen(fieldName);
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
          onOpen={handleOpen}
          isOpen={isOpen}
        ></Field>
        <Field
          fieldName="skills"
          sendToMainArea={sendSkillsToMainArea}
          title="Skills"
          optional="optional"
          titleClassName="skills"
          onOpen={handleOpen}
          isOpen={isOpen}
        ></Field>

        <Field
          fieldName="summary"
          sendToMainArea={sendSummaryToMainArea}
          title="Professional Summary"
          optional="optional"
          titleClassName="summary"
          onOpen={handleOpen}
          isOpen={isOpen}
        ></Field>

        <Field
          fieldName="experience"
          sendToMainArea={sendExperienceToMainArea}
          title="Experience"
          titleClassName="experience-details"
          onOpen={handleOpen}
          isOpen={isOpen}
        ></Field>
      </div>

      <Button
        text="Download"
        className="download-btn"
        handleClick={printCV}
      ></Button>

      <CV
        personalInfo={personalInfo}
        skills={skills}
        summary={summary}
        experience={experience}
      ></CV>
    </main>
  );
}
