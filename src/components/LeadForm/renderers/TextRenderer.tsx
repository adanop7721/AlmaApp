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
  border-bottom: 1px solid ${(p) => (p.$hasError ? "#ef4444" : "#d1d1d1")};
  outline: none;
  font-size: 14px;
  color: #1a1a1a;
  padding: 8px 0;
  background: transparent;

  &::placeholder {
    color: #aaa;
  }

  &:focus {
    border-bottom-color: #1a1a1a;
  }
`;

const ErrorMsg = styled.p`
  font-size: 12px;
  color: #ef4444;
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

  const showError = !!errors && data !== undefined;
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
