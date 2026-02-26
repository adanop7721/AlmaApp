"use client";

import { withJsonFormsControlProps } from "@jsonforms/react";
import {
  ControlProps,
  rankWith,
  and,
  isStringControl,
  schemaMatches,
} from "@jsonforms/core";
import styled from "styled-components";

const Field = styled.div`
  margin-bottom: 20px;
`;

const Textarea = styled.textarea`
  width: 100%;
  border: 1px solid var(--alma-border-input);
  border-radius: 4px;
  outline: none;
  font-size: 13px;
  color: var(--alma-black);
  padding: 12px;
  background: transparent;
  resize: vertical;
  min-height: 120px;
  line-height: 1.6;
  font-family: inherit;

  &::placeholder {
    color: var(--alma-text-icon);
  }

  &:focus {
    border-color: var(--alma-black);
  }
`;

const PLACEHOLDER = `What is your current status and when does it expire? What is your past immigration history? Are you looking for long-term permanent residency or short-term employment visa or both? Are there any timeline considerations?`;

function TextareaRenderer({
  data,
  handleChange,
  path,
  visible,
  enabled,
}: ControlProps) {
  if (!visible) return null;

  return (
    <Field>
      <Textarea
        value={data ?? ""}
        placeholder={PLACEHOLDER}
        disabled={!enabled}
        onChange={(e) => handleChange(path, e.target.value || undefined)}
      />
    </Field>
  );
}

export const textareaRendererTester = rankWith(
  5,
  and(
    isStringControl,
    schemaMatches((s) => (s as { multiline?: boolean }).multiline === true)
  )
);
export default withJsonFormsControlProps(TextareaRenderer);
