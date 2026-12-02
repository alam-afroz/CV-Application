import Form from "./Form";
import Button from "./Button";
import { useState } from "react";
import "../styles/Field.css";

export default function Fields({
  fieldName,
  sendToMainArea,
  title,
  optional,
  titleClassName,
  isOpen,
  onOpen,
}) {
  const [prevInput, setPrevInput] = useState(null);
  // const [reEdit, setReEdit] = useState(false);

  function openField() {
    onOpen(fieldName);
  }
  function closeField() {
    onOpen(null);
    // setReEdit(true);
  }
  function getValues(values) {
    sendToMainArea(values);
    setPrevInput(values);
    console.log(values);
  }
  if (isOpen != fieldName) {
    return (
      <div className="field-close">
        <h2 className={fieldName}>
          {title}
          <span
            className="optional"
            style={{
              fontSize: "16px",
              marginLeft: "4px",
              opacity: "80%",
            }}
          >
            {optional ? "(" + optional + ")" : ""}
          </span>
        </h2>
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
        <Button
          text="X"
          className="close-btn"
          handleClick={closeField}
          // reEdit={reEdit}
        ></Button>
        <Form
          fieldName={fieldName}
          onSubmit={getValues}
          prevInput={prevInput ? prevInput : undefined}
        ></Form>
      </div>
    );
  }
}
