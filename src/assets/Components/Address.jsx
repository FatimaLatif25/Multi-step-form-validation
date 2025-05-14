import InputField from "./InputField";
import SelectField from "./SelectField";

const Address = () => {
  return (
    <>
      <div className="space-y-4">
        <SelectField
          label="Country"
          name="country"
          options={["Pakistan", "USA", "Canada"]}
        />

        <InputField
          label="City"
          type="text"
          name="city"
          placeholder="Enter City"
        />

        <InputField
          label="Street"
          type="text"
          name="street"
          placeholder="Enter Street"
        />
      </div>
    </>
  );
};

export default Address;
