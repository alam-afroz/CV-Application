import "../styles/CV.css";
import picture from "../assets/profile_picture.svg";
import phoneImg from "../assets/phone.svg";
import emailImg from "../assets/mail.svg";
import githubImg from "../assets/github.svg";
import linkedinImg from "../assets/linkedin.png";
import addressImg from "../assets/home.svg";

export default function CV({ personalInfo }) {
  return (
    <>
      <div className="cv">
        <div className="left">
          <div className="personal-info-section">
            <img src={picture} alt="profile" className="picture" />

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
          <div className="skill-section"></div>
        </div>
        <div className="right"></div>
      </div>
    </>
  );
}
