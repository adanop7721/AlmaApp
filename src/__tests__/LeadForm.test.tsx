import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import leadsReducer from "@/store/leadsSlice";

// Mock next/link
jest.mock("next/link", () => {
  const MockLink = ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) => <a href={href}>{children}</a>;
  MockLink.displayName = "MockLink";
  return MockLink;
});

// Mock the API call so tests don't make real HTTP requests
jest.mock("@/lib/api", () => ({
  submitLead: jest.fn(),
}));

import { submitLead } from "@/lib/api";
import LeadForm from "@/components/LeadForm";

const makeStore = () => configureStore({ reducer: { leads: leadsReducer } });

const renderForm = () =>
  render(
    <Provider store={makeStore()}>
      <LeadForm />
    </Provider>
  );

describe("LeadForm", () => {
  it("renders the hero title", () => {
    renderForm();
    expect(screen.getByText(/Get An Assessment/i)).toBeInTheDocument();
  });

  it("renders the submit button", () => {
    renderForm();
    expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
  });

  it("renders key section headings", () => {
    renderForm();
    expect(
      screen.getByText(/Want to understand your visa options/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Visa categories of interest/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/How can we help you/i)).toBeInTheDocument();
  });

  it("does not call submitLead when required fields are empty", async () => {
    renderForm();
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));
    await waitFor(() => {
      expect(submitLead).not.toHaveBeenCalled();
    });
  });
});
