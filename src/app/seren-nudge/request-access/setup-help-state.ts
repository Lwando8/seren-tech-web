export type SetupHelpValues = {
  name: string;
  businessName: string;
  businessType: string;
  city: string;
  email: string;
  phone: string;
  message: string;
};

export type SetupHelpFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Partial<Record<keyof SetupHelpValues, string>>;
  values: SetupHelpValues;
};

export const emptySetupHelpValues: SetupHelpValues = {
  name: "",
  businessName: "",
  businessType: "",
  city: "",
  email: "",
  phone: "",
  message: "",
};

export const initialSetupHelpState: SetupHelpFormState = {
  status: "idle",
  message: "",
  fieldErrors: {},
  values: emptySetupHelpValues,
};
