import "../styles/CV.css";

export default function CV({ personalInfo }) {
  return (
    <>
      <div className="cv">
        <div className="left">
          <div className="personal-info-section">
            <p className="name">{personalInfo.name}</p>
            <p className="phone">{personalInfo.phone}</p>
          </div>
        </div>
        <div className="right"></div>
      </div>
    </>
  );
}
