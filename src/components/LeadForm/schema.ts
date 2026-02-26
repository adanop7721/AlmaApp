import { JsonSchema7 } from "@jsonforms/core";
import countries from "@/lib/countries";

export const leadSchema: JsonSchema7 = {
  type: "object",
  properties: {
    firstName: { type: "string", minLength: 1 },
    lastName: { type: "string", minLength: 1 },
    email: { type: "string", format: "email" },
    country: { type: "string", enum: countries },
    linkedin: { type: "string" },
    visas: {
      type: "array",
      items: { type: "string" },
      uniqueItems: true,
    },
    message: { type: "string", multiline: true } as JsonSchema7,
  },
  required: ["firstName", "lastName", "email", "country"],
};

export const personalInfoUiSchema = {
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

export const visaUiSchema = {
  type: "VerticalLayout",
  elements: [
    { type: "Control", scope: "#/properties/visas", label: "Visa categories" },
  ],
};

export const messageUiSchema = {
  type: "VerticalLayout",
  elements: [
    { type: "Control", scope: "#/properties/message", label: "Message" },
  ],
};
