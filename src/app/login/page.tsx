"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styled from "styled-components";
import { loginRequest } from "@/lib/api";

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--alma-bg-subtle);
`;

const Card = styled.div`
  background: var(--alma-white);
  border: 1px solid var(--alma-border);
  border-radius: 10px;
  padding: 40px 36px;
  width: 100%;
  max-width: 380px;
`;

const Logo = styled.div`
  font-size: 22px;
  font-weight: 700;
  color: var(--alma-black);
  margin-bottom: 28px;
  text-align: center;
`;

const Label = styled.label`
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--alma-text-muted);
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const Input = styled.input`
  width: 100%;
  border: 1px solid var(--alma-border);
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 14px;
  outline: none;
  margin-bottom: 16px;

  &:focus {
    border-color: var(--alma-black);
  }
`;

const ErrorMsg = styled.p`
  font-size: 13px;
  color: var(--alma-error);
  margin-bottom: 12px;
`;

const BackLink = styled(Link)`
  display: inline-block;
  font-size: 13px;
  color: var(--alma-text-muted);
  text-decoration: none;
  margin-bottom: 20px;

  &:hover {
    color: var(--alma-black);
  }
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 12px;
  background: var(--alma-black);
  color: var(--alma-white);
  font-size: 14px;
  font-weight: 600;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: var(--alma-hover-dark);
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await loginRequest(username, password);

    if (res.ok) {
      router.push("/internal");
    } else {
      setError("Invalid username or password");
      setLoading(false);
    }
  };

  return (
    <Page>
      <Card>
        <BackLink href="/">← Back</BackLink>
        <Logo>almã</Logo>
        <form onSubmit={handleLogin}>
          <Label>Username</Label>
          <Input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="admin"
            autoComplete="username"
          />
          <Label>Password</Label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
          />
          {error && <ErrorMsg>{error}</ErrorMsg>}
          <SubmitBtn type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </SubmitBtn>
        </form>
      </Card>
    </Page>
  );
}
