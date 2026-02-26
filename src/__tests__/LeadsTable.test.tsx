import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import leadsReducer, { addLead, LeadStatus } from "@/store/leadsSlice";
import type { Lead } from "@/store/leadsSlice";
import LeadsTable from "@/components/internal/LeadsTable";

jest.mock("@/lib/api", () => ({
  markReachedOut: jest.fn().mockResolvedValue({}),
}));

const makeLead = (overrides: Partial<Lead> = {}): Lead => ({
  id: "lead-1",
  name: "Jorge Ruiz",
  email: "jorge@example.com",
  linkedin: "",
  visas: ["O-1"],
  message: "",
  resumeName: "",
  resumeSize: 0,
  country: "Mexico",
  status: LeadStatus.PENDING,
  createdAt: new Date().toISOString(),
  ...overrides,
});

const makeStore = (leads: Lead[] = []) => {
  const store = configureStore({ reducer: { leads: leadsReducer } });
  leads.forEach((l) => store.dispatch(addLead(l)));
  return store;
};

const renderTable = (leads: Lead[] = []) =>
  render(
    <Provider store={makeStore(leads)}>
      <LeadsTable />
    </Provider>
  );

describe("LeadsTable", () => {
  it("shows empty state when no leads exist", () => {
    renderTable();
    expect(screen.getByText(/No leads yet/i)).toBeInTheDocument();
  });

  it("renders a lead row with name, status, and country", () => {
    renderTable([makeLead()]);
    expect(screen.getByText("Jorge Ruiz")).toBeInTheDocument();
    const pendingEls = screen.getAllByText("Pending");
    expect(pendingEls.some((el) => el.tagName === "SPAN")).toBe(true);
    expect(screen.getByText("Mexico")).toBeInTheDocument();
  });

  it("renders multiple leads", () => {
    renderTable([
      makeLead({ id: "1", name: "Jorge Ruiz" }),
      makeLead({ id: "2", name: "Anna Smith" }),
    ]);
    expect(screen.getByText("Jorge Ruiz")).toBeInTheDocument();
    expect(screen.getByText("Anna Smith")).toBeInTheDocument();
  });

  it("filters leads by search input", () => {
    renderTable([
      makeLead({ id: "1", name: "Jorge Ruiz" }),
      makeLead({ id: "2", name: "Anna Smith" }),
    ]);
    fireEvent.change(screen.getByPlaceholderText(/search/i), {
      target: { value: "anna" },
    });
    expect(screen.getByText("Anna Smith")).toBeInTheDocument();
    expect(screen.queryByText("Jorge Ruiz")).not.toBeInTheDocument();
  });

  it("dispatches setReachedOut when Mark Reached Out is clicked", async () => {
    const { markReachedOut } = require("@/lib/api");
    renderTable([makeLead({ id: "lead-1" })]);

    fireEvent.mouseEnter(screen.getByText("Jorge Ruiz").closest("tr")!);
    const btn = screen.getByRole("button", { name: /mark reached out/i });
    fireEvent.click(btn);

    await waitFor(() => {
      expect(markReachedOut).toHaveBeenCalledWith("lead-1");
    });
  });

  it("shows Reached Out status for a reached-out lead", () => {
    renderTable([makeLead({ id: "1", status: LeadStatus.REACHED_OUT })]);
    const els = screen.getAllByText("Reached Out");
    expect(els.some((el) => el.tagName === "SPAN")).toBe(true);
  });

  it("disables the action button for already reached-out leads", () => {
    renderTable([makeLead({ id: "1", status: LeadStatus.REACHED_OUT })]);
    const btn = screen.getByRole("button", { name: /done/i });
    expect(btn).toBeDisabled();
  });
});
