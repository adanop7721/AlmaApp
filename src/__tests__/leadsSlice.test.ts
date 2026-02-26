import leadsReducer, {
  addLead,
  setReachedOut,
  hydrate,
  LeadStatus,
} from "@/store/leadsSlice";
import type { Lead } from "@/store/leadsSlice";

const makeLead = (overrides: Partial<Lead> = {}): Lead => ({
  id: "test-1",
  name: "Jane Doe",
  email: "jane@example.com",
  linkedin: "",
  visas: ["O-1"],
  message: "",
  resumeName: "",
  resumeSize: 0,
  country: "United States",
  status: LeadStatus.PENDING,
  createdAt: new Date().toISOString(),
  ...overrides,
});

describe("leadsSlice", () => {
  it("returns empty initial state", () => {
    const state = leadsReducer(undefined, { type: "@@INIT" });
    expect(state.items).toEqual([]);
  });

  it("hydrate sets items from payload", () => {
    const leads = [makeLead(), makeLead({ id: "test-2", name: "John Smith" })];
    const state = leadsReducer(undefined, hydrate(leads));
    expect(state.items).toHaveLength(2);
    expect(state.items[0].name).toBe("Jane Doe");
  });

  it("addLead prepends a new lead", () => {
    const first = makeLead({ id: "1", name: "First" });
    const second = makeLead({ id: "2", name: "Second" });

    let state = leadsReducer(undefined, addLead(first));
    state = leadsReducer(state, addLead(second));

    expect(state.items).toHaveLength(2);
    expect(state.items[0].name).toBe("Second");
  });

  it("setReachedOut updates matching lead status", () => {
    const lead = makeLead({ id: "abc", status: LeadStatus.PENDING });
    let state = leadsReducer(undefined, addLead(lead));

    state = leadsReducer(state, setReachedOut("abc"));

    expect(state.items[0].status).toBe(LeadStatus.REACHED_OUT);
  });

  it("setReachedOut does nothing for unknown id", () => {
    const lead = makeLead({ id: "abc", status: LeadStatus.PENDING });
    let state = leadsReducer(undefined, addLead(lead));

    state = leadsReducer(state, setReachedOut("unknown-id"));

    expect(state.items[0].status).toBe(LeadStatus.PENDING);
  });
});
