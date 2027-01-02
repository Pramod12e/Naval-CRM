import {
  CalendarDays,
  Mail,
  MoreHorizontal,
  Phone,
  Search,
  Archive,
  Eye,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useClients } from '../context/ClientContext.jsx';

const statusStyles = {
  Active: 'bg-green-50 text-green-700',
  'On Hold': 'bg-yellow-50 text-yellow-700',
  Completed: 'bg-blue-50 text-blue-700',
  Inactive: 'bg-slate-100 text-slate-600',
};

const projectStyles = {
  'Not Started': 'bg-slate-100 text-slate-600',
  Planning: 'bg-purple-50 text-purple-700',
  Development: 'bg-blue-50 text-blue-700',
  Testing: 'bg-orange-50 text-orange-700',
  Delivered: 'bg-green-50 text-green-700',
};

function Clients() {
  const { clients, archiveClient } = useClients();
  const navigate = useNavigate();
  const [openMenuId, setOpenMenuId] = useState(null);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-slate-400">CRM</p>

        <h2 className="mt-1 text-2xl font-bold text-slate-800">
          Clients
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Manage customers converted from successful leads.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Total Clients"
          value={clients.length}
          color="text-slate-800"
        />

        <SummaryCard
          label="Active Clients"
          value={clients.filter((client) => client.clientStatus === 'Active').length}
          color="text-green-600"
        />

        <SummaryCard
          label="Projects Running"
          value={
            clients.filter(
              (client) =>
                client.projectStatus !== 'Not Started' &&
                client.projectStatus !== 'Delivered'
            ).length
          }
          color="text-blue-600"
        />

        <SummaryCard
          label="Contract Value"
          value={getTotalContractValue(clients)}
          color="text-[#795579]"
        />
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <div className="relative w-full max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              placeholder="Search clients..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#795579]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wider text-slate-400">
                <th className="px-5 py-4">Company</th>
                <th className="px-5 py-4">Contact</th>
                <th className="px-5 py-4">Service</th>
                <th className="px-5 py-4">Contract Value</th>
                <th className="px-5 py-4">Client Status</th>
                <th className="px-5 py-4">Project Status</th>
                <th className="px-5 py-4">Start Date</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {clients.map((client) => (
                <tr
                  key={client.id}
                  onClick={() => navigate(`/clients/${client.id}`)}
                  className="border-t border-slate-100 text-sm hover:bg-[#faf5fa]"
                >
                  <td className="px-5 py-4">
                    <span className="font-semibold text-slate-800 hover:text-[#795579]">
                      {client.company}
                    </span>

                    <p className="mt-1 text-xs text-slate-400">
                      Source lead: {client.sourceLeadId}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-700">
                      {client.contactPerson}
                    </p>

                    <p className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                      <Mail size={13} />
                      {client.email}
                    </p>

                    <p className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                      <Phone size={13} />
                      {client.phone}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {client.requiredService}
                  </td>

                  <td className="px-5 py-4 font-semibold text-slate-700">
                    {client.actualContractValue || '-'}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        statusStyles[client.clientStatus] ||
                        statusStyles.Inactive
                      }`}
                    >
                      {client.clientStatus}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        projectStyles[client.projectStatus] ||
                        projectStyles['Not Started']
                      }`}
                    >
                      {client.projectStatus}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <CalendarDays size={15} />
                      {client.clientStartDate || '-'}
                    </div>
                  </td>

                  <td className="relative px-5 py-4" onClick={(event) => event.stopPropagation()}>
                    <button type="button" onClick={(event) => { event.stopPropagation(); setOpenMenuId(openMenuId === client.id ? null : client.id); }} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-[#795579]">
                      <MoreHorizontal size={18} />
                    </button>

                    {openMenuId === client.id && (
                      <div onClick={(event) => event.stopPropagation()} className="absolute right-5 top-12 z-20 w-44 rounded-xl border border-slate-100 bg-white p-2 shadow-lg">
                        <Link to={`/clients/${client.id}`} onClick={() => setOpenMenuId(null)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-[#faf5fa]">
                          <Eye size={16} /> View Details
                        </Link>
                        <button type="button" onClick={() => { archiveClient(client.id); setOpenMenuId(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                          <Archive size={16} /> Archive Client
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {clients.length === 0 && (
          <div className="p-12 text-center">
            <p className="font-medium text-slate-700">
              No clients yet
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Move a lead to Won to create a client automatically.
            </p>
          </div>
        )}

        <div className="border-t border-slate-100 px-5 py-4">
          <p className="text-sm text-slate-400">
            Showing {clients.length} client{clients.length === 1 ? '' : 's'}
          </p>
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

function getTotalContractValue(clients) {
  const total = clients.reduce((sum, client) => {
    const amount = Number.parseFloat(
      client.actualContractValue?.replace(/[^0-9.]/g, '') || 0
    );

    return sum + amount;
  }, 0);

  return total ? `₹${total.toFixed(1)}L` : '₹0L';
}

export default Clients;
