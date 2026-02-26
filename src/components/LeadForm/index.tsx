"use client";

import { useState } from "react";
import { JsonForms } from "@jsonforms/react";
import { vanillaRenderers, vanillaCells } from "@jsonforms/vanilla-renderers";
import styled from "styled-components";
import { leadSchema, leadUiSchema } from "./schema";
import TextRenderer, { textRendererTester } from "./renderers/TextRenderer";
import SelectRenderer, {
  selectRendererTester,
} from "./renderers/SelectRenderer";

const customRenderers = [
  ...vanillaRenderers,
  { tester: textRendererTester, renderer: TextRenderer },
  { tester: selectRendererTester, renderer: SelectRenderer },
];

const Wrapper = styled.div`
  min-height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Hero = styled.div`
  width: 100%;
  background-color: #c8d98a;
  padding: 32px 24px 48px;
  position: relative;
  overflow: hidden;
`;

const HeroInner = styled.div`
  max-width: 480px;
  margin: 0 auto;
`;

const AlmaLogo = styled.div`
  font-size: 22px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 24px;
  letter-spacing: -0.5px;
`;

const HeroTitle = styled.h1`
  font-size: 32px;
  font-weight: 800;
  color: #1a1a1a;
  line-height: 1.2;
`;

const FormSection = styled.div`
  width: 100%;
  max-width: 480px;
  padding: 40px 24px 60px;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 32px;
`;

const SectionIcon = styled.div`
  font-size: 36px;
  margin-bottom: 12px;
`;

const SectionTitle = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 8px;
`;

const SectionSubtitle = styled.p`
  font-size: 14px;
  color: #555;
  line-height: 1.6;
  max-width: 360px;
  margin: 0 auto;
`;

export default function LeadForm() {
  const [data, setData] = useState({});

  return (
    <Wrapper>
      <Hero>
        <HeroInner>
          <AlmaLogo>almã</AlmaLogo>
          <HeroTitle>
            Get An Assessment
            <br />
            Of Your Immigration Case
          </HeroTitle>
        </HeroInner>
      </Hero>

      <FormSection>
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
          uischema={leadUiSchema}
          data={data}
          renderers={customRenderers}
          cells={vanillaCells}
          onChange={({ data }) => setData(data)}
        />
      </FormSection>
    </Wrapper>
  );
}
