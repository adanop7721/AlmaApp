"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import styled from "styled-components";
import { LogOut } from "lucide-react";
import { logoutRequest } from "@/lib/api";

const Nav = styled.aside`
  width: 200px;
  min-height: 100vh;
  background: linear-gradient(
    180deg,
    var(--alma-lime) 0%,
    var(--alma-white) 30%
  );
  border-right: 1px solid var(--alma-border);
  display: flex;
  flex-direction: column;
  padding: 28px 20px;
`;

const Logo = styled.div`
  font-size: 26px;
  font-weight: 800;
  color: var(--alma-black);
  margin-bottom: 40px;
  letter-spacing: -0.5px;
`;

const NavLink = styled(Link)<{ $active?: boolean }>`
  display: block;
  font-size: 14px;
  font-weight: ${(p) => (p.$active ? "700" : "400")};
  color: var(--alma-black);
  text-decoration: none;
  margin-bottom: 14px;

  &:hover {
    opacity: 0.6;
  }
`;

const Spacer = styled.div`
  flex: 1;
`;

const UserSection = styled.div`
  position: relative;
`;

const AdminRow = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  width: 100%;

  &:hover {
    opacity: 0.7;
  }
`;

const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--alma-black);
  color: var(--alma-white);
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const AdminName = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: var(--alma-black);
`;

const Dropdown = styled.div`
  position: absolute;
  bottom: calc(100% + 8px);
  left: 0;
  width: 100%;
  background: var(--alma-white);
  border: 1px solid var(--alma-border);
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  overflow: hidden;
`;

const DropdownItem = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 10px 14px;
  font-size: 13px;
  color: var(--alma-black);
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;

  &:hover {
    background: var(--alma-bg-hover);
  }
`;

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = async () => {
    setOpen(false);
    await logoutRequest();
    router.push("/login");
  };

  return (
    <Nav>
      <Logo>almã</Logo>
      <NavLink href="/internal" $active={pathname === "/internal"}>
        Leads
      </NavLink>
      <NavLink
        href="/internal/settings"
        $active={pathname === "/internal/settings"}
      >
        Settings
      </NavLink>
      <Spacer />
      <UserSection ref={ref}>
        {open && (
          <Dropdown>
            <DropdownItem onClick={handleLogout}>
              <LogOut size={14} />
              Sign out
            </DropdownItem>
          </Dropdown>
        )}
        <AdminRow onClick={() => setOpen((v) => !v)}>
          <Avatar>A</Avatar>
          <AdminName>Admin</AdminName>
        </AdminRow>
      </UserSection>
    </Nav>
  );
}
