import React, { useState } from "react";
import PersonalInformation from "./PersonalInformation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormSubmission from "./FormSubmission";
import Address from "./Address";
import Account from "./Account";

const MultiStepForm = () => {
  const [step, setStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    country: "",
    city: "",
    street: "",
    username: "",
    password: "",
    confirm_password: "",
  };

  const validationSchema = Yup.object().shape({
    ...(step == 0 && {
      firstName: Yup.string().required("First name is required"),
      lastName: Yup.string().required("Last name is required"),
      email: Yup.string().email("Invalid Email").required("Email is required"),
    }),
    ...(step == 1 && {
      country: Yup.string().required("Country is required"),
      city: Yup.string().required("City is required"),
      street: Yup.string().required("Street is required"),
    }),
    ...(step == 2 && {
      username: Yup.string().min(4, "username must be at least 4 character"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
      confirm_password: Yup.string()
        .oneOf([Yup.ref("password")], "password must be match")
        .required("Confirm password is required"),
    }),
  });

  const handleSubmit = async (values) => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      setIsSubmitted(true);
      console.log("Form Submitted Successfully");
    }
  };
  return (
    <>
      <div className="bg-white p-8 rounded shadow-md max-w-lg w-full">
        <h1 className="text-center font-bold text-lg mb-3 ">
          Multi-Step Form{" "}
        </h1>
        {/* <div className="mb-6">
          <div className="h-5 bg-gray-400 rounded-full "> */}
        {/* <div className="h-full bg-blue-500 transition-all duration-300"></div> */}
        {/* </div>
        </div> */}
        {isSubmitted ? (
          <FormSubmission />
        ) : (
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            <Form autoComplete="off">
              {step == 0 && <PersonalInformation />}
              {step == 1 && <Address />}
              {step == 2 && <Account />}
              <div className="flex justify-between mt-6">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="bg-gray-300 px-4 py-2 text-gray-800 rounded"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  className="bg-blue-600 px-4 py-2 text-white rounded"
                >
                  {step == 2 ? "Submit" : "Next"}
                </button>
              </div>
            </Form>
          </Formik>
        )}
      </div>
    </>
  );
};
export default MultiStepForm;
