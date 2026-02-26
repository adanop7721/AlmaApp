import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export enum LeadStatus {
  PENDING = "PENDING",
  REACHED_OUT = "REACHED_OUT",
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  linkedin: string;
  visas: string[];
  message: string;
  resumeName: string;
  resumeSize: number;
  country: string;
  status: LeadStatus;
  createdAt: string;
}

interface LeadsState {
  items: Lead[];
}

const loadFromStorage = (): Lead[] => {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem("alma_leads");
  return raw ? JSON.parse(raw) : [];
};

const saveToStorage = (leads: Lead[]) => {
  localStorage.setItem("alma_leads", JSON.stringify(leads));
};

const initialState: LeadsState = {
  items: [],
};

const leadsSlice = createSlice({
  name: "leads",
  initialState,
  reducers: {
    hydrate(state, action: PayloadAction<Lead[]>) {
      state.items = action.payload;
    },
    addLead(state, action: PayloadAction<Lead>) {
      state.items.unshift(action.payload);
      saveToStorage(state.items);
    },
    setReachedOut(state, action: PayloadAction<string>) {
      const lead = state.items.find((l) => l.id === action.payload);
      if (lead) {
        lead.status = LeadStatus.REACHED_OUT;
        saveToStorage(state.items);
      }
    },
  },
});

export { loadFromStorage };
export const { hydrate, addLead, setReachedOut } = leadsSlice.actions;
export default leadsSlice.reducer;
