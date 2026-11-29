import { useState } from "react";
import Input from "./Input";
import Button from "./Button";

export default function Form({ fieldName, onSubmit }) {
  if (fieldName === "personal-info") {
    const [values, setValues] = useState({
      name: "",
      email: "",
      phone: "",
      address: "",
      linkedin: "",
      github: "",
      occupation: "",
    });
    function handleChanges(e) {
      setValues({ ...values, [e.target.name]: e.target.value });
    }
    function handleSubmit(e) {
      e.preventDefault();
      onSubmit(values);
    }
    return (
      <>
        <form onSubmit={handleSubmit}>
          <Input
            label="Name"
            placeholder="Full Name"
            required={true}
            id="name"
            handleChanges={handleChanges}
          />
          <Input
            label="Contact No."
            placeholder="phone number"
            required={false}
            id="phone"
            handleChanges={handleChanges}
          />

          <Button text="Submit" className="submit-btn" type="submit"></Button>
        </form>
      </>
    );
  }
}
