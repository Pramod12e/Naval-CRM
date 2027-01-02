import { useEffect, useState } from 'react';
import { ArrowLeft, Edit3, FileText, History, Paperclip, Save, UserRound, X, CalendarDays } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useClients } from '../context/ClientContext.jsx';

function ClientDetails() {
  const { id } = useParams();
  const { getClientById, updateClient } = useClients();
  const currentUserRole = 'CEO_ADMIN';
  const client = getClientById(id);
  const [draftClient, setDraftClient] = useState(client || null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (client) setDraftClient(client);
  }, [client]);

  if (!client || !draftClient) {
    return <div className="rounded-2xl bg-white p-6 text-slate-600">Client not found.</div>;
  }

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setDraftClient((current) => ({
      ...current,
      [name]: files ? files[0]?.name || '' : value,
    }));
  };

  const saveChanges = (event) => {
    event.preventDefault();
    updateClient(id, draftClient);
    setIsEditing(false);
  };

  const cancelEditing = () => {
    setDraftClient(client);
    setIsEditing(false);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <Link to="/clients" className="rounded-xl p-2 text-slate-500 hover:bg-white hover:text-[#795579]">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <p className="text-sm text-slate-400">CRM / Clients</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-800">Client Details</h2>
          </div>
        </div>

        {!isEditing ? (
          <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 rounded-xl bg-[#795579] px-4 py-3 text-sm font-medium text-white hover:bg-[#674766]">
            <Edit3 size={17} /> Edit Client
          </button>
        ) : (
          <div className="flex gap-3">
            <button onClick={cancelEditing} className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-600">
              <X size={17} /> Cancel
            </button>
            <button form="client-edit-form" type="submit" className="flex items-center gap-2 rounded-xl bg-[#795579] px-4 py-3 text-sm font-medium text-white">
              <Save size={17} /> Save Changes
            </button>
          </div>
        )}
      </div>

      <form id="client-edit-form" onSubmit={saveChanges} className="space-y-6">
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Company Name" name="company" value={client.company} draftValue={draftClient.company} editing={isEditing} onChange={handleChange} />
            <Field label="Contact Person" name="contactPerson" value={client.contactPerson} draftValue={draftClient.contactPerson} editing={isEditing} onChange={handleChange} />
            <Field label="Email" name="email" value={client.email} draftValue={draftClient.email} editing={isEditing} onChange={handleChange} />
            <Field label="Phone" name="phone" value={client.phone} draftValue={draftClient.phone} editing={isEditing} onChange={handleChange} />
            <Field label="Required Service" name="requiredService" value={client.requiredService} draftValue={draftClient.requiredService} editing={isEditing} onChange={handleChange} />
            <Field label="Actual Contract Value" name="actualContractValue" value={client.actualContractValue} draftValue={draftClient.actualContractValue} editing={isEditing} onChange={handleChange} />
            <SelectField label="Client Status" name="clientStatus" value={client.clientStatus} draftValue={draftClient.clientStatus} editing={isEditing} onChange={handleChange} options={['Active', 'On Hold', 'Completed', 'Inactive']} />
            <SelectField label="Project Status" name="projectStatus" value={client.projectStatus} draftValue={draftClient.projectStatus} editing={isEditing} onChange={handleChange} options={['Not Started', 'Planning', 'Development', 'Testing', 'Delivered']} />
            <Field label="Client Start Date" name="clientStartDate" value={client.clientStartDate} draftValue={draftClient.clientStartDate} editing={isEditing} onChange={handleChange} />
            <Field label="Delivery Team" name="deliveryTeam" value={client.deliveryTeam} draftValue={draftClient.deliveryTeam} editing={isEditing} onChange={handleChange} />
            <Field label="Completion Date" name="completionDate" value={client.completionDate} draftValue={draftClient.completionDate} editing={isEditing} onChange={handleChange} />
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <TextSection label="Requirement Summary" name="requirementSummary" value={client.requirementSummary} draftValue={draftClient.requirementSummary} editing={isEditing} onChange={handleChange} />
          <TextSection label="Client Notes" name="clientNotes" value={client.clientNotes} draftValue={draftClient.clientNotes} editing={isEditing} onChange={handleChange} />
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <Paperclip size={19} className="text-[#795579]" /> Attachments
          </h3>
          {isEditing ? (
            <input type="file" name="attachment" onChange={handleChange} className="mt-4 w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500" />
          ) : (
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
              <FileText size={19} className="text-[#795579]" />
              <span className="text-sm text-slate-600">{client.attachment || 'No attachment'}</span>
            </div>
          )}
        </section>
        

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800">Activity History</h3>
          <div className="mt-5 space-y-4">
            {(client.activities || []).map((activity, index) => (
              <div key={`${activity.text}-${index}`} className="flex items-center gap-3">
                <div className="h-2.5 w-2.5 rounded-full bg-[#795579]" />
                <div>
                  <p className="text-sm font-medium text-slate-700">{activity.text}</p>
                  <p className="mt-1 flex items-center gap-2 text-xs text-slate-400"><CalendarDays size={13} />{activity.date}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        {currentUserRole === 'CEO_ADMIN' && (
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <History size={19} className="text-[#795579]" /> Audit History
          </h3>
          <div className="mt-5 space-y-4">
            {(client.auditHistory || []).map((item, index) => (
              <div key={`${item.action}-${index}`} className="flex gap-3">
                <div className="mt-1 h-2.5 w-2.5 rounded-full bg-[#795579]" />
                <div>
                  <p className="text-sm font-semibold text-slate-800">{item.action}</p>
                  <p className="mt-1 text-xs text-slate-400">By {item.user} - {item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        )}

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-800"><UserRound size={19} className="text-[#795579]" /> Source Information</h3>
          <p className="mt-4 text-sm text-slate-600">Created automatically from lead: <span className="font-semibold">{client.sourceLeadId}</span></p>
        </section>
      </form>
    </div>
  );
}

function Field({ label, name, value, draftValue, editing, onChange }) {
  return <div><label className="mb-2 block text-sm font-medium text-slate-700">{label}</label>{editing ? <input name={name} value={draftValue || ''} onChange={onChange} className="w-full rounded-xl border border-[#d9b8d5] bg-[#fffaff] px-4 py-3 text-sm outline-none" /> : <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">{value || '-'}</p>}</div>;
}

function SelectField({ label, name, value, draftValue, editing, onChange, options }) {
  return <div><label className="mb-2 block text-sm font-medium text-slate-700">{label}</label>{editing ? <select name={name} value={draftValue} onChange={onChange} className="w-full rounded-xl border border-[#d9b8d5] bg-[#fffaff] px-4 py-3 text-sm outline-none">{options.map((option) => <option key={option}>{option}</option>)}</select> : <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">{value || '-'}</p>}</div>;
}

function TextSection({ label, name, value, draftValue, editing, onChange }) {
  return <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"><h3 className="text-lg font-semibold text-slate-800">{label}</h3>{editing ? <textarea name={name} value={draftValue || ''} onChange={onChange} rows={5} className="mt-4 w-full resize-none rounded-xl border border-[#d9b8d5] bg-[#fffaff] px-4 py-3 text-sm outline-none" /> : <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">{value || '-'}</p>}</section>;
}

export default ClientDetails;
