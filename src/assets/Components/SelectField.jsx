import { Field, ErrorMessage } from "formik";
const SelectField = ({ label, name, options = [] }) => {
  return (
    <>
      <div>
        <label className="block font-medium text-gray-700 mb-3">{label}</label>
        <Field
          as="Select"
          name={name}
          className="block w-full border border-gray-300 rounded px-3 py-2 focus:outline-none"
        >
          <option value={""}>Select Option</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Field>
        <ErrorMessage name={name} component="div" className="text-red-500" />
      </div>
    </>
  );
};

export default SelectField;
