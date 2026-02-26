"use client";

import { withJsonFormsControlProps } from "@jsonforms/react";
import { ControlProps, rankWith, schemaMatches } from "@jsonforms/core";
import styled from "styled-components";

const Wrapper = styled.div`
  margin-bottom: 8px;
`;

const Option = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
  font-size: 14px;
  color: #1a1a1a;
  cursor: pointer;

  input[type="checkbox"] {
    width: 16px;
    height: 16px;
    cursor: pointer;
    accent-color: #1a1a1a;
  }
`;

const VISA_OPTIONS = ["O-1", "EB-1A", "EB-2 NIW", "I don't know"];

function CheckboxGroupRenderer({
  data,
  handleChange,
  path,
  visible,
}: ControlProps) {
  if (!visible) return null;

  const selected: string[] = data ?? [];

  const toggle = (val: string) => {
    const next = selected.includes(val)
      ? selected.filter((v) => v !== val)
      : [...selected, val];
    handleChange(path, next.length ? next : undefined);
  };

  return (
    <Wrapper>
      {VISA_OPTIONS.map((opt) => (
        <Option key={opt}>
          <input
            type="checkbox"
            checked={selected.includes(opt)}
            onChange={() => toggle(opt)}
          />
          {opt}
        </Option>
      ))}
    </Wrapper>
  );
}

export const checkboxGroupTester = rankWith(
  5,
  schemaMatches((s) => s.type === "array" && s.uniqueItems === true)
);
export default withJsonFormsControlProps(CheckboxGroupRenderer);
