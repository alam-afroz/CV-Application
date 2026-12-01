import { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import "../styles/Form.css";

export default function Form({ fieldName, onSubmit, prevInput }) {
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
      if (prevInput != undefined) {
        setValues({ ...prevInput, [e.target.name]: e.target.value });
      } else {
        setValues({ ...values, [e.target.name]: e.target.value });
      }
    }
    // console.log(values);
    function handleSubmit(e) {
      e.preventDefault();

      onSubmit(values);
    }
    return (
      <>
        <form className="form-personal-info" onSubmit={handleSubmit}>
          <Input
            label="Name*"
            placeholder="Full Name"
            required={true}
            id="name"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.name : undefined}
          />
          <Input
            type="tel"
            label="Contact No.*"
            placeholder="989XXXX"
            required={false}
            id="phone"
            handleChanges={handleChanges}
          />
          <Input
            type="email"
            label="email"
            placeholder="example@abc.com"
            required={false}
            id="email"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.email : undefined}
          />
          <Input
            type="text"
            label="address"
            placeholder="JS Colony, Coding Town"
            required={false}
            id="address"
            handleChanges={handleChanges}
          />
          <Input
            type="url"
            label="Github"
            placeholder="github_id"
            required={false}
            id="github"
            handleChanges={handleChanges}
          />
          <Input
            type="url"
            label="LinkedIn"
            placeholder="linkedin_id"
            required={false}
            id="linkedin"
            handleChanges={handleChanges}
          />
          <Input
            type="text"
            label="Work Title"
            placeholder="ex. UI/UX Designer"
            required={false}
            id="occupation"
            handleChanges={handleChanges}
          />

          <Button text="Submit" className="submit-btn" type="submit"></Button>
        </form>
      </>
    );
  }
}
