"use client";

import { useState } from "react";
import { JsonForms } from "@jsonforms/react";
import { vanillaRenderers, vanillaCells } from "@jsonforms/vanilla-renderers";
import { ValidationMode } from "@jsonforms/core";
import Link from "next/link";
import styled from "styled-components";
import ThankYou from "./ThankYou";
import { useAppDispatch } from "@/store/hooks";
import { addLead } from "@/store/leadsSlice";
import { submitLead } from "@/lib/api";
import {
  leadSchema,
  personalInfoUiSchema,
  visaUiSchema,
  messageUiSchema,
} from "./schema";
import TextRenderer, { textRendererTester } from "./renderers/TextRenderer";
import SelectRenderer, {
  selectRendererTester,
} from "./renderers/SelectRenderer";
import CheckboxGroupRenderer, {
  checkboxGroupTester,
} from "./renderers/CheckboxGroupRenderer";
import TextareaRenderer, {
  textareaRendererTester,
} from "./renderers/TextareaRenderer";

const customRenderers = [
  ...vanillaRenderers,
  { tester: textRendererTester, renderer: TextRenderer },
  { tester: selectRendererTester, renderer: SelectRenderer },
  { tester: checkboxGroupTester, renderer: CheckboxGroupRenderer },
  { tester: textareaRendererTester, renderer: TextareaRenderer },
];

const Wrapper = styled.div`
  min-height: 100vh;
  background: var(--alma-white);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Hero = styled.div`
  width: 100%;
  background-color: var(--alma-lime);
  padding: 40px 24px 56px;
  position: relative;
  overflow: hidden;
`;

const HeroCircle = styled.div<{
  size: number;
  top: number;
  left: number;
  opacity?: number;
}>`
  position: absolute;
  width: ${(p) => p.size}px;
  height: ${(p) => p.size}px;
  border-radius: 50%;
  background-color: var(--alma-circle-bg);
  top: ${(p) => p.top}px;
  left: ${(p) => p.left}px;
  opacity: ${(p) => p.opacity ?? 1};
`;

const HeroInner = styled.div`
  max-width: 480px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const AlmaLogo = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: var(--alma-black);
  margin-bottom: 28px;
  letter-spacing: -0.5px;
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  color: var(--alma-black);
  text-decoration: none;
  opacity: 0.6;
  margin-bottom: 20px;

  &:hover {
    opacity: 1;
  }
`;

const HeroTitle = styled.h1`
  font-size: 34px;
  font-weight: 800;
  color: var(--alma-black);
  line-height: 1.2;
`;

const FormSection = styled.div`
  width: 100%;
  max-width: 480px;
  padding: 40px 24px 60px;
`;

const SectionBlock = styled.div`
  margin-bottom: 36px;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 24px;
`;

const SectionIcon = styled.div`
  font-size: 34px;
  margin-bottom: 10px;
`;

const SectionTitle = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: var(--alma-black);
  margin-bottom: 6px;
`;

const SectionSubtitle = styled.p`
  font-size: 13px;
  font-weight: 600;
  color: var(--alma-black);
  line-height: 1.6;
  max-width: 420px;
  margin: 0 auto;
`;

const FileUploadArea = styled.label`
  display: block;
  border: 1px dashed var(--alma-border-dashed);
  border-radius: 6px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  margin-bottom: 8px;
  font-size: 13px;
  color: var(--alma-text-faint);
  transition: border-color 0.15s;

  &:hover {
    border-color: var(--alma-text-dim);
    color: var(--alma-text-muted);
  }

  input {
    display: none;
  }
`;

const FileName = styled.p`
  font-size: 12px;
  color: var(--alma-text-muted);
  text-align: center;
  margin-top: 4px;
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 16px;
  background: var(--alma-black);
  color: var(--alma-white);
  font-size: 15px;
  font-weight: 600;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 24px;

  &:hover {
    background: var(--alma-hover-dark);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

interface FormData {
  firstName?: string;
  lastName?: string;
  email?: string;
  country?: string;
  linkedin?: string;
  visas?: string[];
  message?: string;
}

export default function LeadForm() {
  const dispatch = useAppDispatch();
  const [data, setData] = useState<FormData>({});
  const [resume, setResume] = useState<File | null>(null);
  const [errors, setErrors] = useState<unknown[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);

  const validationMode: ValidationMode = submitted
    ? "ValidateAndShow"
    : "ValidateAndHide";

  const isFormValid = () => {
    const required = ["firstName", "lastName", "email", "country"] as const;
    const allFilled = required.every((f) => !!data[f]);
    return allFilled && errors.length === 0;
  };

  const handleSubmit = async () => {
    setSubmitted(true);
    if (!isFormValid()) return;

    try {
      const lead = await submitLead({
        name: `${data.firstName} ${data.lastName}`,
        email: data.email!,
        country: data.country!,
        linkedin: data.linkedin ?? "",
        visas: data.visas ?? [],
        message: data.message ?? "",
        resumeName: resume?.name ?? "",
        resumeSize: resume?.size ?? 0,
      });
      dispatch(addLead(lead));
      setDone(true);
    } catch (err) {
      console.error("Submit failed:", err);
    }
  };

  if (done) return <ThankYou />;

  return (
    <Wrapper>
      <Hero>
        <HeroCircle size={220} top={-60} left={-80} />
        <HeroCircle size={160} top={30} left={-30} opacity={0.7} />
        <HeroCircle size={100} top={80} left={60} opacity={0.5} />
        <HeroInner>
          <BackLink href="/">← Back</BackLink>
          <AlmaLogo>almã</AlmaLogo>
          <HeroTitle>
            Get An Assessment
            <br />
            Of Your Immigration Case
          </HeroTitle>
        </HeroInner>
      </Hero>

      <FormSection>
        <SectionBlock>
          <SectionHeader>
            <SectionIcon>📋</SectionIcon>
            <SectionTitle>Want to understand your visa options?</SectionTitle>
            <SectionSubtitle>
              Submit the form below and our team of experienced attorneys will
              review your information and send a preliminary assessment of your
              case based on your goals.
            </SectionSubtitle>
          </SectionHeader>

          <JsonForms
            schema={leadSchema}
            uischema={personalInfoUiSchema}
            data={data}
            renderers={customRenderers}
            cells={vanillaCells}
            validationMode={validationMode}
            onChange={({ data, errors: e }) => {
              setData(data);
              setErrors(e ?? []);
            }}
          />
        </SectionBlock>

        <SectionBlock>
          <SectionHeader>
            <SectionIcon>🎲</SectionIcon>
            <SectionTitle>Visa categories of interest?</SectionTitle>
          </SectionHeader>

          <JsonForms
            schema={leadSchema}
            uischema={visaUiSchema}
            data={data}
            renderers={customRenderers}
            cells={vanillaCells}
            validationMode={validationMode}
            onChange={({ data }) => setData(data)}
          />
        </SectionBlock>

        <SectionBlock>
          <SectionHeader>
            <SectionIcon>💜</SectionIcon>
            <SectionTitle>How can we help you?</SectionTitle>
          </SectionHeader>

          <JsonForms
            schema={leadSchema}
            uischema={messageUiSchema}
            data={data}
            renderers={customRenderers}
            cells={vanillaCells}
            validationMode={validationMode}
            onChange={({ data }) => setData(data)}
          />
        </SectionBlock>

        <SectionBlock>
          <FileUploadArea>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResume(e.target.files?.[0] ?? null)}
            />
            {resume ? resume.name : "Upload Resume / CV (PDF, DOC)"}
          </FileUploadArea>
          {resume && <FileName>{(resume.size / 1024).toFixed(0)} KB</FileName>}
        </SectionBlock>

        <SubmitBtn type="button" onClick={handleSubmit}>
          Submit
        </SubmitBtn>
      </FormSection>
    </Wrapper>
  );
}
