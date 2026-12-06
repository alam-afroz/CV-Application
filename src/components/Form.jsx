import { useState } from "react";
import { useEffect } from "react";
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
            required={true}
            id="phone"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.phone : undefined}
          />
          <Input
            type="email"
            label="email"
            placeholder="example@abc.com"
            required={true}
            id="email"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.email : undefined}
          />
          <Input
            type="text"
            label="address"
            placeholder="JS Colony, Coding Town"
            required={true}
            id="address"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.address : undefined}
          />
          <Input
            type="url"
            label="Github"
            placeholder="github_id"
            required={false}
            id="github"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.github : undefined}
          />
          <Input
            type="url"
            label="LinkedIn"
            placeholder="linkedin_id"
            required={false}
            id="linkedin"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.linkedin : undefined}
          />
          <Input
            type="text"
            label="Work Title"
            placeholder="ex. UI/UX Designer"
            required={false}
            id="occupation"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.occupation : undefined}
          />

          <Button text="Submit" className="submit-btn" type="submit"></Button>
        </form>
      </>
    );
  }
  //skills
  if (fieldName === "skills") {
    const [values, setValues] = useState({
      skill1: "",
      skill2: "",
      skill3: "",
      skill4: "",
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
        <form className="form-skills" onSubmit={handleSubmit}>
          <Input
            label="Skill 1"
            placeholder="HTML & CSS"
            required={false}
            id="skill1"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.skill1 : undefined}
          />
          <Input
            label="Skill 2"
            placeholder="Vanilla Javascript"
            required={false}
            id="skill2"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.skill2 : undefined}
          />
          <Input
            label="Skill 3"
            placeholder="React"
            required={false}
            id="skill3"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.skill3 : undefined}
          />
          <Input
            label="Skill 4"
            placeholder="Node js"
            required={false}
            id="skill 4"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.skill4 : undefined}
          />

          <Button text="Submit" className="submit-btn" type="submit"></Button>
        </form>
      </>
    );
  }
  //professional summary
  if (fieldName === "summary") {
    const [values, setValues] = useState({
      summary: "",
    });

    function handleChanges(e) {
      if (prevInput != undefined) {
        setValues({ ...prevInput, [e.target.name]: e.target.value });
        console.log(e);
      } else {
        setValues({ ...values, [e.target.name]: e.target.value });
        console.log(e);
      }
    }
    // console.log(values);
    function handleSubmit(e) {
      e.preventDefault();

      onSubmit(values);
    }
    return (
      <>
        <form className="form-skills" onSubmit={handleSubmit}>
          <textarea
            name="summary"
            id="summary"
            onChange={handleChanges}
            defaultValue={values.summary}
            rows={6}
          />

          <Button text="Submit" className="submit-btn" type="submit"></Button>
        </form>
      </>
    );
  }
  //experience
  if (fieldName === "experience") {
    const [values, setValues] = useState({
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

    const [checkbox, setCheckbox] = useState(false);
    function markCurrent() {
      setCheckbox(!checkbox);
      if (checkbox === false) {
        setValues((prev) => ({
          ...prev,
          experience1: {
            ...prev.experience1,
            end: "Current",
            current: true,
          },
        }));
      } else {
        setValues((prev) => ({
          ...prev,
          experience1: {
            ...prev.experience1,
            end: "",
            current: false,
          },
        }));
      }
    }
    function handleChanges(e) {
      if (prevInput != undefined) {
        setValues({
          ...prevInput,
          experience1: {
            ...prevInput.experience1,
            [e.target.name]: e.target.value,
          },
        });
        console.log(e, "form");
      } else {
        setValues((values) => ({
          ...values,
          experience1: {
            ...values.experience1,
            [e.target.name]: e.target.value,
          },
        }));
        console.log(e, "fo");
      }
    }
    function addResponsibility() {
      let num = Object.keys(values.experience1.responsibility).length;
      setValues((prev) => ({
        ...prev,
        experience1: {
          ...prev.experience1,
          responsibility: {
            ...prev.experience1.responsibility,
            ["responsibility" + (num + 2)]: "",
          },
        },
      }));
      console.log("done", values.experience1.responsibility);
    }
    function updateResponsibility(e) {
      console.log("it worked", e.target.value);
      if (prevInput != undefined) {
        setValues({
          ...prevInput,
          experience1: {
            ...prevInput.experience1,
            responsibility: {
              ...prevInput.experience1.responsibility,
              [e.target.name]: e.target.value,
            },
          },
        });
        console.log(values.experience1.responsibility.responsibility2, "form");
      } else {
        setValues((prev) => ({
          ...prev,
          experience1: {
            ...prev.experience1,
            responsibility: {
              ...prev.experience1.responsibility,
              [e.target.name]: e.target.value,
            },
          },
        }));
        console.log(e, "fo");
      }
    }
    // console.log(values);
    function handleSubmit(e) {
      e.preventDefault();

      onSubmit(values);

      console.log(values.experience1.responsibility.responsibility2, "submit");
    }
    return (
      <>
        <form className="form-experience" onSubmit={handleSubmit}>
          <Input
            label="Position Title"
            placeholder="Project Manager"
            required={false}
            id="position"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.experience1.position : undefined}
          />
          <Input
            label="Company Name"
            placeholder="Null Enterprises"
            required={false}
            id="company"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.experience1.company : undefined}
          />
          <div className="responsibility">
            <Input
              label="Responsibility1"
              placeholder="Planning, Scheduling, Execution..."
              required={false}
              id="responsibility1"
              handleChanges={handleChanges}
              value={
                prevInput ? prevInput.experience1.responsibility1 : undefined
              }
            />
            {Object.values(values.experience1.responsibility).map(
              (responsibility, index) => (
                <span className="responsibility-item" key={index}>
                  <Input
                    key={index + 2}
                    label={`Responsiblity ${index + 2}`}
                    placeholder="Planning, Scheduling, Execution..."
                    required={false}
                    id={`responsibility${index + 2}`}
                    handleChanges={updateResponsibility}
                    value={responsibility}
                  />
                </span>
              ),
            )}
          </div>
          <Input
            type="date"
            label="Start Date"
            required={false}
            id="start"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.experience1.start : undefined}
          />
          <Input
            type="date"
            label="End Date"
            required={false}
            id="end"
            disabled={values.experience1.current ? true : false}
            handleChanges={handleChanges}
            value={prevInput ? prevInput.experience1.end : undefined}
          />
          <span className="checkbox-container">
            <Input
              type="checkbox"
              label="Currently Joined"
              required={false}
              id="current"
              handleChanges={markCurrent}
              value={prevInput ? prevInput.experience1.current : undefined}
            />
          </span>
          <Button
            text="Add Responsibility"
            className="add-btn"
            type="button"
            handleClick={addResponsibility}
          ></Button>
          <Button text="Submit" className="submit-btn" type="submit"></Button>
        </form>
      </>
    );
  }
  // Education
  if (fieldName === "education") {
    const [values, setValues] = useState({
      school: "",
      grade: "",
      schoolYear: "",
      university: "",
      universityYear: "",
      course: "",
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
        <form className="form-education" onSubmit={handleSubmit}>
          <p>Please fill at least on of the education fields</p>
          <Input
            label="School"
            placeholder="Local Variable School of Science & Tech"
            required={false}
            id="school"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.school : undefined}
          />
          <Input
            label="Grade"
            placeholder="Grade 12"
            required={false}
            id="grade"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.grade : undefined}
          />
          <Input
            label="Year of Study"
            placeholder="2021-2022"
            required={false}
            id="schoolYear"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.schoolYear : undefined}
          />
          <Input
            label="University/ College"
            placeholder="Props University of Technologia"
            required={false}
            id="university"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.university : undefined}
          />
          <Input
            label="Course"
            placeholder="Bachelor of Breathing"
            required={false}
            id="course"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.course : undefined}
          />
          <Input
            label="Course Duration"
            placeholder="2022-2025"
            required={false}
            id="universityYear"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.universityYear : undefined}
          />

          <Button text="Submit" className="submit-btn" type="submit"></Button>
        </form>
      </>
    );
  }
  //certificate
  if (fieldName === "certificate") {
    const [values, setValues] = useState({
      certificate1: "",
      certificate: {
        certificate2: "",
      },
    });

    function handleChanges(e) {
      if (prevInput != undefined) {
        setValues({
          ...prevInput,

          [e.target.name]: e.target.value,
        });
        console.log(e, "form");
      } else {
        setValues((values) => ({
          ...values,

          [e.target.name]: e.target.value,
        }));
        console.log(e, "fo");
      }
    }
    function addCertificate() {
      let num = Object.keys(values.certificate).length;
      setValues((prev) => ({
        ...prev,

        certificate: {
          ...prev.certificate,
          ["certificate" + (num + 2)]: "",
        },
      }));
      console.log("done", values.certificate);
    }
    function updateCertificate(e) {
      console.log("it worked", e.target.value);
      if (prevInput != undefined) {
        setValues({
          ...prevInput,
          certificate: {
            ...prevInput.certificate,

            [e.target.name]: e.target.value,
          },
        });
        console.log(values.prevInput.certificate, "form");
      } else {
        setValues((prev) => ({
          ...prev,
          certificate: {
            ...prev.certificate,

            [e.target.name]: e.target.value,
          },
        }));
        console.log(e, "fo");
      }
    }
    // console.log(values);
    function handleSubmit(e) {
      e.preventDefault();

      onSubmit(values);

      // console.log(values.experience1.responsibility.responsibility2, "submit");
    }
    return (
      <>
        <form className="form-certificate" onSubmit={handleSubmit}>
          <Input
            label="Certificate 1"
            placeholder="AbC Certificate from XYZ platform"
            required={false}
            id="certificate1"
            handleChanges={handleChanges}
            value={prevInput ? prevInput.certificate1 : undefined}
          />
          <div className="certificate">
            {Object.values(values.certificate).map((certificate, index) => (
              <span className="certificate-items" key={index}>
                <Input
                  key={index + 2}
                  label={`Certificate ${index + 2}`}
                  placeholder="AI in Brainrot by Person from Platform"
                  required={false}
                  id={`certificate${index + 2}`}
                  handleChanges={updateCertificate}
                  value={certificate}
                />
              </span>
            ))}
          </div>

          <Button
            text="Add Certificate"
            className="add-btn"
            type="button"
            handleClick={addCertificate}
          ></Button>
          <Button text="Submit" className="submit-btn" type="submit"></Button>
        </form>
      </>
    );
  }
  if (fieldName === "profile-picture") {
    const [profilePic, setProfilePic] = useState(undefined);
    function handleChanges(e) {
      setProfilePic(e.target.files[0]);
    }
    function handleSubmit(e) {
      e.preventDefault();

      onSubmit(profilePic);
    }
    return (
      <>
        <form className="form-picture" onSubmit={handleSubmit}>
          <label htmlFor="profile-pic"></label>
          <input
            type="file"
            id="profile-pic"
            name="profile-pic"
            accept=".jpg, .png, .jpeg"
            onChange={handleChanges}
          />
          <Button text="Submit" className="submit-btn" type="submit"></Button>
        </form>
      </>
    );
  }
}
