import { Field, ErrorMessage } from "formik";

const InputField = ({ label, name, type = "text", placeholder }) => {
  return (
    <>
      <div>
        <label
          htmlFor="firstName"
          className="block font-medium text-gray-700 mb-3"
        >
          {label}
        </label>
        <Field
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          className="block w-full border border-gray-300 rounded px-3 py-2 focus:outline-none"
        />
        <ErrorMessage name={name} component="div" className="text-red-500" />
      </div>
    </>
  );
};

export default InputField;
