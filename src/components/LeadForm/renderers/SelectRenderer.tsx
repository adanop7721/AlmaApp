"use client";

import { withJsonFormsControlProps } from "@jsonforms/react";
import { ControlProps, rankWith, isEnumControl } from "@jsonforms/core";
import styled from "styled-components";

const Field = styled.div`
  margin-bottom: 20px;
  position: relative;
`;

const Select = styled.select<{ $hasError?: boolean }>`
  width: 100%;
  border: none;
  border-bottom: 1px solid ${(p) => (p.$hasError ? "#ef4444" : "#d1d1d1")};
  outline: none;
  font-size: 14px;
  color: #1a1a1a;
  padding: 8px 0;
  background: transparent;
  appearance: none;
  cursor: pointer;

  &:focus {
    border-bottom-color: #1a1a1a;
  }
`;

const Arrow = styled.span`
  position: absolute;
  right: 4px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  font-size: 10px;
  color: #888;
`;

const ErrorMsg = styled.p`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
`;

function SelectRenderer({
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

  const options = (schema.enum as string[]) ?? [];
  const showError = !!errors && data !== undefined;

  return (
    <Field>
      <Select
        value={data ?? ""}
        disabled={!enabled}
        $hasError={showError}
        onChange={(e) => handleChange(path, e.target.value || undefined)}
      >
        <option value="" disabled hidden>
          {label}
          {required ? " *" : ""}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </Select>
      <Arrow>▼</Arrow>
      {showError && <ErrorMsg>{errors}</ErrorMsg>}
    </Field>
  );
}

export const selectRendererTester = rankWith(4, isEnumControl);
export default withJsonFormsControlProps(SelectRenderer);
