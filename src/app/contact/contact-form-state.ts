export type ContactFormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Partial<Record<keyof ContactFormValues, string>>;
  values: ContactFormValues;
};

export const emptyContactFormValues: ContactFormValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  interest: "",
  message: "",
};

export const initialContactFormState: ContactFormState = {
  status: "idle",
  message: "",
  fieldErrors: {},
  values: emptyContactFormValues,
};
