export type SetupHelpFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export const initialSetupHelpState: SetupHelpFormState = {
  status: "idle",
  message: "",
};
