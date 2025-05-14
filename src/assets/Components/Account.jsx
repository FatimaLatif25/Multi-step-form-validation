import InputField from "./InputField";
const Account = () => {
  return (
    <>
      <div className="space-y-4">
        <InputField
          label="Username"
          type="text"
          name="username"
          placeholder="Enter Username"
        />

        <InputField
          label="Password"
          type="password"
          name="password"
          placeholder="Enter Password"
        />

        <InputField
          label="Confirm Password"
          type="password"
          name="confirm_password"
          placeholder="Enter Confirm Password"
        />
      </div>
    </>
  );
};

export default Account;
