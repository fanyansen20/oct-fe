import * as Yup from "yup";

// Define the IFLogin interface
export interface IFLogin {
  emailOrCrewCode: string;
  password: string;
}

export const useLoginValidation = () => {
  const schema = Yup.object<IFLogin>().shape({
    emailOrCrewCode: Yup.string().required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  // Initial values for Formik
  const initialLoginValues: IFLogin = {
    emailOrCrewCode: "",
    password: "",
  };

  return { schema, initialLoginValues };
};

export const setupAdminSchema = Yup.object().shape({
  newPassword: Yup.string().required("New Password is required"),
  confirmPassword: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("newPassword")], "Passwords must match"),
});

export type SetupAdminForm = Yup.InferType<typeof setupAdminSchema>;

export const accessorLoginSchema = Yup.object().shape({
  crewCode: Yup.number()
    .typeError("Crew Code must be a number")
    .required("Crew Code is required"),
  password: Yup.string().required("Password is required"),
});

export type AccessorLoginForm = Omit<
  Yup.InferType<typeof accessorLoginSchema>,
  "crewCode"
> & {
  crewCode: string;
};

export const setupAssessorSchema = Yup.object().shape({
  crewCode: Yup.number()
    .typeError("Crew Code must be a number")
    .required("Crew Code is required"),
  email: Yup.string().email("Email is not valid").required("Email is required"),
  newPassword: Yup.string().required("New Password is required"),
  confirmPassword: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("newPassword")], "Passwords must match"),
});

export type SetupAssessorForm = Omit<
  Yup.InferType<typeof setupAssessorSchema>,
  "crewCode"
> & {
  crewCode: string;
};

export const forgotPasswordSchema = Yup.object().shape({
  email: Yup.string().email("Email is not valid").required("Email is required"),
});

export type ForgotPasswordForm = Yup.InferType<typeof forgotPasswordSchema>;
