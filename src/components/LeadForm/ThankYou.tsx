"use client";

import Link from "next/link";
import styled from "styled-components";

const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--alma-white);
  padding: 24px;
`;

const Card = styled.div`
  text-align: center;
  max-width: 420px;
`;

const Icon = styled.div`
  font-size: 52px;
  margin-bottom: 20px;
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 700;
  color: var(--alma-black);
  margin-bottom: 12px;
`;

const Body = styled.p`
  font-size: 14px;
  color: var(--alma-text-muted);
  line-height: 1.7;
  margin-bottom: 32px;
`;

const BackBtn = styled(Link)`
  display: inline-block;
  padding: 14px 32px;
  background: var(--alma-black);
  color: var(--alma-white);
  font-size: 14px;
  font-weight: 600;
  border-radius: 6px;
  text-decoration: none;

  &:hover {
    background: var(--alma-hover-dark);
  }
`;

export default function ThankYou() {
  return (
    <Wrapper>
      <Card>
        <Icon>📄</Icon>
        <Title>Thank You</Title>
        <Body>
          Your information was submitted to our team of immigration attorneys.
          Expect an email from hello@tryalma.ai.
        </Body>
        <BackBtn href="/">Go Back to Homepage</BackBtn>
      </Card>
    </Wrapper>
  );
}
