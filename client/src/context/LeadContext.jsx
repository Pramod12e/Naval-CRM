import { createContext, useContext, useState } from "react";
import { useClients } from "./ClientContext.jsx";

const initialLeads = [
  {
    id: "lead-001",
    title: "Mobile App Development",
    company: "ABC Technologies",
    contactPerson: "Rahul Sharma",
    email: "rahul@abc.com",
    phone: "+91 98765 43210",
    requiredService: "Mobile Application",
    leadSource: "Referral",
    priority: "High",
    expectedRevenue: "₹12.5L",
    expectedClosingDate: "25 March 2026",
    startingDate: "10 April 2026",
    followUpDate: "Today",
    assignedPerson: "Business Team Head",
    status: "New",
    requirementSummary: "",
    internalRemarks: "",
    attachment: "",
    lostReason: "",
  },
  {
    id: "lead-002",
    title: "CRM Development",
    company: "BrightApps Pvt Ltd",
    contactPerson: "Neha Verma",
    email: "neha@brightapps.com",
    phone: "+91 98765 12345",
    requiredService: "CRM Software",
    leadSource: "LinkedIn",
    priority: "Medium",
    expectedRevenue: "₹8.2L",
    expectedClosingDate: "30 March 2026",
    startingDate: "15 April 2026",
    followUpDate: "Tomorrow",
    assignedPerson: "Business Team Head",
    status: "Contacted",
    requirementSummary: "",
    internalRemarks: "",
    attachment: "",
    lostReason: "",
  },
  {
    id: "lead-003",
    title: "Website Development",
    company: "BluePeak Technologies",
    contactPerson: "Amit Singh",
    email: "amit@bluepeak.com",
    phone: "+91 98765 67890",
    requiredService: "Web Application",
    leadSource: "Website",
    priority: "Low",
    expectedRevenue: "₹6.8L",
    expectedClosingDate: "10 April 2026",
    startingDate: "20 April 2026",
    followUpDate: "28 March 2026",
    assignedPerson: "Business Team Head",
    status: "Requirement Received",
    requirementSummary: "Business website with an admin dashboard.",
    internalRemarks: "",
    attachment: "",
    lostReason: "",
  },
];

const LeadContext = createContext(null);

export function LeadProvider({ children }) {
  const [leads, setLeads] = useState(initialLeads);
  const { createClientFromLead } = useClients();

  const getLeadById = (id) => {
    return leads.find((lead) => lead.id === id);
  };

  const updateLead = (id, updates) => {
    setLeads((currentLeads) =>
      currentLeads.map((lead) => {
        if (lead.id !== id) {
          return lead;
        }

        const updatedLead = {
          ...lead,
          ...updates,
        };

        if (updatedLead.status === "Won" && lead.status !== "Won") {
          createClientFromLead(updatedLead);
        }

        return updatedLead;
      }),
    );
  };

  const addLead = (newLead) => {
    setLeads((currentLeads) => [
      ...currentLeads,
      {
        ...newLead,
        id: `lead-${Date.now()}`,
      },
    ]);
  };

  const archiveLead = (id) => {
    setLeads((currentLeads) => currentLeads.filter((lead) => lead.id !== id));
  };

  return (
    <LeadContext.Provider
      value={{
        leads,
        getLeadById,
        updateLead,
        addLead,
        archiveLead,
      }}
    >
      {children}
    </LeadContext.Provider>
  );
}

export function useLeads() {
  const context = useContext(LeadContext);

  if (!context) {
    throw new Error("useLeads must be used inside LeadProvider");
  }

  return context;
}
