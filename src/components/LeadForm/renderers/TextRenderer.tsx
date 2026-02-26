"use client";

import { withJsonFormsControlProps } from "@jsonforms/react";
import { ControlProps, rankWith, isStringControl } from "@jsonforms/core";
import styled from "styled-components";

const Field = styled.div`
  margin-bottom: 20px;
`;

const Input = styled.input<{ $hasError?: boolean }>`
  width: 100%;
  border: none;
  border-bottom: 1px solid
    ${(p) => (p.$hasError ? "var(--alma-error)" : "var(--alma-border-input)")};
  outline: none;
  font-size: 14px;
  color: var(--alma-black);
  padding: 8px 0;
  background: transparent;

  &::placeholder {
    color: var(--alma-text-icon);
  }

  &:focus {
    border-bottom-color: var(--alma-black);
  }
`;

const ErrorMsg = styled.p`
  font-size: 12px;
  color: var(--alma-error);
  margin-top: 4px;
`;

function TextRenderer({
  data,
  handleChange,
  path,
  label,
  errors,
  required,
  visible,
  enabled,
  schema,
}: ControlProps) {
  if (!visible) return null;

  const showError = !!errors;
  const inputType = schema.format === "email" ? "email" : "text";

  return (
    <Field>
      <Input
        type={inputType}
        value={data ?? ""}
        placeholder={label + (required ? " *" : "")}
        disabled={!enabled}
        $hasError={showError}
        onChange={(e) => handleChange(path, e.target.value || undefined)}
      />
      {showError && <ErrorMsg>{errors}</ErrorMsg>}
    </Field>
  );
}

export const textRendererTester = rankWith(3, isStringControl);
export default withJsonFormsControlProps(TextRenderer);
