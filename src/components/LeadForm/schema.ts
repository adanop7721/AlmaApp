import { JsonSchema7 } from "@jsonforms/core";

export const leadSchema: JsonSchema7 = {
  type: "object",
  properties: {
    firstName: {
      type: "string",
      minLength: 1,
    },
    lastName: {
      type: "string",
      minLength: 1,
    },
    email: {
      type: "string",
      format: "email",
    },
    country: {
      type: "string",
    },
    linkedin: {
      type: "string",
    },
    visas: {
      type: "array",
      items: {
        type: "string",
        enum: ["O-1", "EB-1A", "EB-2 NIW", "I don't know"],
      },
      uniqueItems: true,
    },
    message: {
      type: "string",
    },
  },
  required: ["firstName", "lastName", "email", "country"],
};

export const leadUiSchema = {
  type: "VerticalLayout",
  elements: [
    { type: "Control", scope: "#/properties/firstName", label: "First Name" },
    { type: "Control", scope: "#/properties/lastName", label: "Last Name" },
    { type: "Control", scope: "#/properties/email", label: "Email" },
    {
      type: "Control",
      scope: "#/properties/country",
      label: "Country of Citizenship",
    },
    {
      type: "Control",
      scope: "#/properties/linkedin",
      label: "LinkedIn / Personal Website URL",
    },
  ],
};
