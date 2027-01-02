import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLeads } from "../context/LeadContext.jsx";
import { CalendarDays, MoreHorizontal, Plus } from "lucide-react";

const stages = [
  "New",
  "Contacted",
  "Requirement Received",
  "Quotation Sent",
  "Negotiation",
  "Won",
  "Lost",
];

const initialLeads = [
  {
    id: "lead-001",
    company: "ABC Technologies",
    contact: "Rahul Sharma",
    service: "Mobile Application",
    revenue: "₹12.5L",
    priority: "High",
    followUp: "Today",
    status: "New",
    requirementSummary: "",
  },
  {
    id: "lead-002",
    company: "BrightApps Pvt Ltd",
    contact: "Neha Verma",
    service: "CRM Software",
    revenue: "₹8.2L",
    priority: "Medium",
    followUp: "Tomorrow",
    status: "Contacted",
    requirementSummary: "",
  },
  {
    id: "lead-003",
    company: "BluePeak Technologies",
    contact: "Amit Singh",
    service: "Web Application",
    revenue: "₹6.8L",
    priority: "Low",
    followUp: "28 Mar 2026",
    status: "Requirement Received",
    requirementSummary: "Business website with an admin dashboard.",
  },
];

const priorityStyles = {
  High: "bg-red-50 text-red-600",
  Medium: "bg-orange-50 text-orange-600",
  Low: "bg-green-50 text-green-600",
};

function Pipeline() {
  const navigate = useNavigate();

  const { leads, updateLead } = useLeads();
  const [draggedLead, setDraggedLead] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const getStageLeads = (stage) =>
    leads.filter((lead) => lead.status === stage);

  const handleDragStart = (lead) => {
    setDraggedLead(lead);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleDrop = (newStage) => {
    if (!draggedLead) return;

    if (
      newStage === "Requirement Received" &&
      !draggedLead.requirementSummary.trim()
    ) {
      alert(
        "Requirement details are required before moving this lead to this stage.",
      );

      navigate(`/leads/${draggedLead.id}`, {
        state: {
          openEdit: true,
          requiredField: "requirementSummary",
        },
      });

      setDraggedLead(null);
      return;
    }

    updateLead(draggedLead.id, {
      status: newStage,
    });

    setDraggedLead(null);
  };

  const handleCardDoubleClick = (leadId) => {
    navigate(`/leads/${leadId}`);
  };

  const toggleMenu = (event, leadId) => {
    event.stopPropagation();

    setOpenMenuId((currentId) => (currentId === leadId ? null : leadId));
  };

  const openEditMode = (event, leadId) => {
    event.stopPropagation();
    setOpenMenuId(null);

    navigate(`/leads/${leadId}`, {
      state: {
        openEdit: true,
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end gap-3">
        <Link
          to="/leads"
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          Row View
        </Link>

        <Link
          to="/leads/new"
          className="flex items-center gap-2 rounded-xl bg-[#795579] px-4 py-3 text-sm font-medium text-white hover:bg-[#674766]"
        >
          <Plus size={17} />
          Add Lead
        </Link>
      </div>

      {/* Stage count summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {stages
          .filter((stage) => stage !== "Lost")
          .map((stage) => (
            <div
              key={stage}
              className="rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-sm"
            >
              <p className="truncate text-xs text-slate-400">{stage}</p>

              <p className="mt-1 text-xl font-bold text-slate-800">
                {getStageLeads(stage).length}
              </p>
            </div>
          ))}
      </div>

      {/* Kanban board */}
      <div className="overflow-x-auto">
        <div className="flex min-w-[1750px] gap-5 pb-4">
          {stages.map((stage) => (
            <div
              key={stage}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(stage)}
              className="min-h-[650px] w-64 shrink-0 rounded-2xl bg-white shadow-sm"
            >
              <div className="border-b border-slate-100 px-4 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h3 className="text-sm font-semibold text-slate-800">
                      {stage}
                    </h3>

                    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-500">
                      {getStageLeads(stage).length}
                    </span>
                  </div>

                  {stage === "New" && (
                    <button
                      type="button"
                      onClick={() => navigate("/leads/new")}
                      className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-slate-500 hover:text-[#795579]"
                      aria-label="Add new lead"
                    >
                      <Plus size={16} />
                    </button>
                  )}
                </div>
              </div>

              <div className="min-h-[590px] space-y-3 bg-slate-50 p-3">
                {getStageLeads(stage).map((lead) => (
                  <div
                    key={lead.id}
                    draggable
                    onDragStart={() => handleDragStart(lead)}
                    onDoubleClick={() => handleCardDoubleClick(lead.id)}
                    className="relative w-full cursor-grab rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md active:cursor-grabbing"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-800">
                          {lead.company}
                        </h4>

                        <p className="mt-1 text-xs text-slate-400">
                          {lead.contact}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(event) => toggleMenu(event, lead.id)}
                        className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        aria-label={`Actions for ${lead.company}`}
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    </div>

                    {openMenuId === lead.id && (
                      <div
                        onClick={(event) => event.stopPropagation()}
                        className="absolute right-3 top-11 z-20 w-36 rounded-xl border border-slate-100 bg-white p-2 shadow-lg"
                      >
                        <button
                          type="button"
                          onClick={(event) => openEditMode(event, lead.id)}
                          className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-[#faf5fa] hover:text-[#795579]"
                        >
                          Edit Lead
                        </button>
                      </div>
                    )}

                    <p className="mt-3 text-xs text-slate-500">
                      {lead.service}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-semibold text-slate-800">
                        {lead.revenue}
                      </span>

                      <span
                        className={`rounded-full px-2 py-1 text-[10px] font-medium ${priorityStyles[lead.priority]}`}
                      >
                        {lead.priority}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-1 text-xs text-slate-400">
                      <CalendarDays size={13} />
                      {lead.followUp}
                    </div>
                  </div>
                ))}

                {getStageLeads(stage).length === 0 && (
                  <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-400">
                    Drop a lead here
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Pipeline;
