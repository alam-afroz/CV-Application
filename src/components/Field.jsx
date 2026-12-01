import Form from "./Form";
import Button from "./Button";
import { useState } from "react";
import "../styles/Field.css";

export default function Fields({
  fieldName,
  sendToMainArea,
  title,
  titleClassName,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [prevInput, setPrevInput] = useState(null);

  function openField() {
    setIsOpen(!isOpen);
  }
  function getValues(values) {
    sendToMainArea(values);
    setPrevInput(values);
  }
  if (!isOpen) {
    return (
      <div className="field-close">
        <h2 className={fieldName}>Personal Details</h2>
        <Button
          text="Edit"
          className="edit-btn"
          handleClick={openField}
        ></Button>
      </div>
    );
  } else {
    return (
      <div className="field-open">
        <h2 className={titleClassName}>{title}</h2>
        <Button text="X" className="close-btn" handleClick={openField}></Button>
        <Form
          fieldName={fieldName}
          onSubmit={getValues}
          prevInput={prevInput ? prevInput : undefined}
        ></Form>
      </div>
    );
  }
}
