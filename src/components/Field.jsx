import Form from "./Form";
import Button from "./Button";

export default function Fields({ fieldName, sendToMainArea }) {
  function getPersonalInfo(values) {
    sendToMainArea(values);
  }
  return (
    <>
      <Form fieldName={fieldName} onSubmit={getPersonalInfo}></Form>
    </>
  );
}
