import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Archive,
  CalendarDays,
  ChevronDown,
  Edit3,
  Eye,
  Filter,
  Mail,
  MoreHorizontal,
  Phone,
  Plus,
  Search,
} from 'lucide-react';

const leads = [
  {
    id: 'lead-001',
    title: 'Mobile App Development',
    company: 'ABC Technologies',
    contact: 'Rahul Sharma',
    email: 'rahul@abc.com',
    phone: '+91 98765 43210',
    service: 'Mobile Application',
    source: 'Referral',
    priority: 'High',
    revenue: '₹12.5L',
    followUp: 'Today',
    status: 'Negotiation',
  },
  {
    id: 'lead-002',
    title: 'CRM Development',
    company: 'BrightApps Pvt Ltd',
    contact: 'Neha Verma',
    email: 'neha@brightapps.com',
    phone: '+91 98765 12345',
    service: 'CRM Software',
    source: 'LinkedIn',
    priority: 'Medium',
    revenue: '₹8.2L',
    followUp: 'Tomorrow',
    status: 'Quotation Sent',
  },
  {
    id: 'lead-003',
    title: 'Website Development',
    company: 'BluePeak Technologies',
    contact: 'Amit Singh',
    email: 'amit@bluepeak.com',
    phone: '+91 98765 67890',
    service: 'Web Application',
    source: 'Website',
    priority: 'Low',
    revenue: '₹6.8L',
    followUp: '28 Mar 2026',
    status: 'Requirement Received',
  },
];

const statusStyles = {
  New: 'bg-slate-100 text-slate-600',
  Contacted: 'bg-blue-50 text-blue-600',
  'Requirement Received': 'bg-yellow-50 text-yellow-700',
  'Quotation Sent': 'bg-purple-50 text-purple-700',
  Negotiation: 'bg-orange-50 text-orange-700',
  Won: 'bg-green-50 text-green-700',
  Lost: 'bg-red-50 text-red-600',
};

const priorityStyles = {
  High: 'text-red-600',
  Medium: 'text-orange-600',
  Low: 'text-green-600',
};

function Leads() {
  const navigate = useNavigate();
  const [openMenuId, setOpenMenuId] = useState(null);

  const handleRowClick = (leadId) => {
    navigate(`/leads/${leadId}`);
  };

  const toggleMenu = (event, leadId) => {
    event.stopPropagation();

    setOpenMenuId((currentId) =>
      currentId === leadId ? null : leadId
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-400">CRM</p>

          <h2 className="mt-1 text-2xl font-bold text-slate-800">
            Leads
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Manage potential customers and business opportunities.
          </p>
        </div>

        <Link
          to="/leads/new"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#795579] px-4 py-3 text-sm font-medium text-white hover:bg-[#674766]"
        >
          <Plus size={18} />
          Add Lead
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Total Leads" value="128" color="text-slate-800" />
        <SummaryCard label="New Leads" value="18" color="text-blue-600" />
        <SummaryCard label="High Priority" value="9" color="text-red-600" />
        <SummaryCard label="Expected Revenue" value="₹42.8L" color="text-green-600" />
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search leads..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#795579]"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50"
            >
              <Filter size={16} />
              Filter
            </button>

            <button
              type="button"
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50"
            >
              Status
              <ChevronDown size={16} />
            </button>

            <button
              type="button"
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50"
            >
              Priority
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wider text-slate-400">
                <th className="px-5 py-4">Lead / Company</th>
                <th className="px-5 py-4">Contact</th>
                <th className="px-5 py-4">Service</th>
                <th className="px-5 py-4">Priority</th>
                <th className="px-5 py-4">Revenue</th>
                <th className="px-5 py-4">Follow-up</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((lead) => (
                <tr
                  key={lead.id}
                  onClick={() => handleRowClick(lead.id)}
                  className="cursor-pointer border-t border-slate-100 text-sm hover:bg-[#faf5fa]"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">
                      {lead.company}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {lead.title}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-700">
                      {lead.contact}
                    </p>

                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                      <Mail size={13} />
                      {lead.email}
                    </div>

                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                      <Phone size={13} />
                      {lead.phone}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {lead.service}

                    <p className="mt-1 text-xs text-slate-400">
                      Source: {lead.source}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className={`font-medium ${priorityStyles[lead.priority]}`}>
                      {lead.priority}
                    </span>
                  </td>

                  <td className="px-5 py-4 font-semibold text-slate-700">
                    {lead.revenue}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <CalendarDays size={15} />
                      {lead.followUp}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[lead.status]}`}
                    >
                      {lead.status}
                    </span>
                  </td>

                  <td
                    className="relative px-5 py-4"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={(event) => toggleMenu(event, lead.id)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <MoreHorizontal size={18} />
                    </button>

                    {openMenuId === lead.id && (
                      <div className="absolute right-5 top-12 z-30 w-44 rounded-xl border border-slate-100 bg-white p-2 shadow-lg">
                        <Link
                          to={`/leads/${lead.id}`}
                          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-[#faf5fa] hover:text-[#795579]"
                        >
                          <Eye size={16} />
                          View Details
                        </Link>

                        <button
                          type="button"
                          onClick={() => console.log('Archive:', lead.id)}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <Archive size={16} />
                          Archive Lead
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4">
          <p className="text-sm text-slate-400">
            Showing 3 of 128 leads
          </p>

          <div className="flex gap-2">
            <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-500">
              Previous
            </button>

            <button className="rounded-lg bg-[#795579] px-3 py-2 text-sm text-white">
              1
            </button>

            <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-500">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ label, value, color }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-2 text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

export default Leads;