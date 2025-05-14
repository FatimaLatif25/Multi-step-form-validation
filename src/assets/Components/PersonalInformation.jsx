import { Field, ErrorMessage } from "formik";
import InputField from "./InputField";

const PersonalInformation = () => {
  return (
    <>
      <div className="space-y-4">
        <InputField
          label="First Name"
          type="text"
          name="firstName"
          placeholder="Enter First Name"
        />
        <InputField
          label="Last Name"
          type="text"
          name="lastName"
          placeholder="Enter Last Name"
        />
        <InputField
          label="Email"
          type="email"
          name="email"
          placeholder="Enter Email"
        />
      </div>
    </>
  );
};

export default PersonalInformation;
