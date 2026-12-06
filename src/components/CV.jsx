import "../styles/CV.css";
import profilePicture from "../assets/profile_picture.svg";
import phoneImg from "../assets/phone.svg";
import emailImg from "../assets/mail.svg";
import githubImg from "../assets/github.svg";
import linkedinImg from "../assets/linkedin.png";
import addressImg from "../assets/home.svg";

export default function CV({
  personalInfo,
  skills,
  summary,
  experience,
  education,
  certificate,
  picture,
}) {
  console.table(picture);

  let objectUrl;
  objectUrl = picture ? URL.createObjectURL(picture) : undefined;

  return (
    <>
      <div className="cv">
        <div className="left">
          <div className="personal-info-section">
            <img
              src={picture ? objectUrl : profilePicture}
              alt="profile"
              className="picture"
            />

            <p className="name"> {personalInfo.name}</p>
            <p className="occupation">{personalInfo.occupation}</p>
            <p className="contact">Contact</p>
            <p className="phone">
              <img src={phoneImg} alt="icon" className="phone-img icon" />
              {personalInfo.phone}
            </p>
            <p className="email">
              <img src={emailImg} alt="icon" className="email-img icon" />
              {personalInfo.email}
            </p>
            <p className="address">
              <img src={addressImg} alt="icon" className="address-img icon" />
              {personalInfo.address}
            </p>
            <p className="github">
              {personalInfo.github ? (
                <img src={githubImg} alt="icon" className="github-img icon" />
              ) : null}
              {personalInfo.github}
            </p>
            <p className="linkedin">
              {personalInfo.linkedin ? (
                <img
                  src={linkedinImg}
                  alt="icon"
                  className="linkedin-img icon"
                />
              ) : null}
              {personalInfo.linkedin}
            </p>
          </div>

          <div className="skills-section">
            <p className="skills-in-cv">Skills</p>
            <ul className="skill-list">
              {Object.values(skills).map((skill) =>
                skill != "" ? (
                  <li className="skill-item" key={skill}>
                    {skill}
                  </li>
                ) : undefined,
              )}
            </ul>
          </div>
        </div>
        <div className="right">
          <div className="summary-section">
            {summary.summary != "" ? (
              <div>
                <p className="summary-in-cv">Professional Summary</p>
                <p className="summary-details" style={{ fontSize: "18px" }}>
                  {summary.summary}
                </p>
              </div>
            ) : undefined}
          </div>
          <div className="experience-section">
            <p className="experience-in-cv">Experience</p>
            <div className="date-and-company">
              <p className="date">
                {experience.experience1.start}
                {` - `}
                {experience.experience1.end}
              </p>

              <p className="company">{experience.experience1.company}</p>
            </div>

            <p className="position">{experience.experience1.position}</p>
            <p className="key-resp">Key Responsibility</p>
            <ul className="responsibility-list">
              <li className="responsibility-item-in-cv">
                {experience.experience1.responsibility1}
              </li>
              {Object.values(experience.experience1.responsibility).map(
                (resp, index) => (
                  <li className="responsibility-item-in-cv" key={index + 2}>
                    {resp}
                  </li>
                ),
              )}
            </ul>
          </div>
          <div className="education-section">
            <p className="education-in-cv">Education</p>
            <div className="school-section">
              <p className="school-year">{education.schoolYear}</p>
              <div className="school-and-grade">
                <p className="grade">{education.grade}</p>
                <p className="school">{education.school}</p>
              </div>
            </div>
            <div className="university-section">
              <p className="university-year">{education.universityYear}</p>
              <div className="university-and-course">
                <p className="course">{education.course}</p>
                <p className="university">{education.university}</p>
              </div>
            </div>
          </div>
          <div className="certificate-section">
            <p className="certificate-in-cv">Certifications</p>
            <ul className="certificate-list">
              <p className="certificate1">{"1. " + certificate.certificate1}</p>
              {Object.values(certificate.certificate).map((cert, index) =>
                cert != "" ? (
                  <li className="certificate-item" key={index}>
                    {index + 2 + ". " + cert}
                  </li>
                ) : undefined,
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
