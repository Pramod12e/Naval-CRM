import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  Edit3,
  FileText,
  History,
  Mail,
  Paperclip,
  Phone,
  Save,
  UserRound,
  X,
} from 'lucide-react';
import { Link, useParams ,useLocation} from 'react-router-dom';
import { useLeads } from '../context/LeadContext.jsx';

const initialLead = {
  title: 'Mobile App Development',
  company: 'ABC Technologies',
  contactPerson: 'Rahul Sharma',
  email: 'rahul@abc.com',
  phone: '+91 98765 43210',
  requiredService: 'Mobile Application',
  leadSource: 'Referral',
  priority: 'High',
  expectedRevenue: '₹12.5L',
  expectedClosingDate: '25 March 2026',
  startingDate: '10 April 2026',
  followUpDate: 'Today',
  assignedPerson: 'Business Team Head',
  status: 'Negotiation',
  requirementSummary:
    'Customer requires an Android and iOS application for internal business operations.',
  internalRemarks:
    'Customer is interested. Final pricing discussion is pending.',
  attachment: 'mobile-app-requirements.pdf',
  lostReason: '',
};

const quotations = [
  {
    number: 'QT-2026-001',
    service: 'Mobile Application Development',
    amount: '₹12.5L',
    status: 'Sent',
    createdDate: '22 March 2026',
    validUntil: '30 March 2026',
  },
];

const auditHistory = [
  {
    action: 'Lead status changed',
    user: 'Business Team Head',
    oldValue: 'Contacted',
    newValue: 'Negotiation',
    date: '24 March 2026, 10:30 AM',
  },
  {
    action: 'Expected revenue updated',
    user: 'CEO/Admin',
    oldValue: '₹10L',
    newValue: '₹12.5L',
    date: '24 March 2026, 11:15 AM',
  },
];

function LeadDetails() {
  const { id } = useParams();
  const location = useLocation();

  const currentUserRole = 'CEO_ADMIN';
  // Change to 'BUSINESS_HEAD' to test the Business Head view.

  const { getLeadById, updateLead } = useLeads();
  const lead = getLeadById(id);
  const [draftLead, setDraftLead] = useState(lead || null);
 const [isEditing, setIsEditing] = useState(
  location.state?.openEdit === true
);

  useEffect(() => {
    if (lead) {
      setDraftLead(lead);
    }
  }, [lead]);

  if (!lead || !draftLead) {
    return (
      <div className="rounded-2xl bg-white p-6 text-slate-600">
        Lead not found.
      </div>
    );
  }

  const startEditing = () => {
    setDraftLead(lead);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraftLead(lead);
    setIsEditing(false);
  };

  const handleChange = (event) => {
    const { name, value, files } = event.target;

    setDraftLead((currentLead) => ({
      ...currentLead,
      [name]: files ? files[0]?.name : value,
    }));
  };

  const saveChanges = (event) => {
    event.preventDefault();

    if (draftLead.status === 'Lost' && !draftLead.lostReason.trim()) {
      alert('Please enter a lost reason.');
      return;
    }

    updateLead(id, draftLead);
    setIsEditing(false);
  };



  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <Link
            to="/leads"
            className="rounded-xl p-2 text-slate-500 hover:bg-white hover:text-[#795579]"
          >
            <ArrowLeft size={20} />
          </Link>

          <div>
            <p className="text-sm text-slate-400">
              CRM / Leads / {id}
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-800">
              Lead Details
            </h2>
          </div>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={startEditing}
            className="flex items-center gap-2 rounded-xl bg-[#795579] px-4 py-3 text-sm font-medium text-white hover:bg-[#674766]"
          >
            <Edit3 size={17} />
            Edit Lead
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              type="button"
              onClick={cancelEditing}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50"
            >
              <X size={17} />
              Cancel
            </button>

            <button
              type="submit"
              form="lead-edit-form"
              className="flex items-center gap-2 rounded-xl bg-[#795579] px-4 py-3 text-sm font-medium text-white hover:bg-[#674766]"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        )}
      </div>

      <form id="lead-edit-form" onSubmit={saveChanges} className="space-y-6">
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800">
            Lead Information
          </h3>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <Field
              label="Lead Title"
              name="title"
              value={lead.title}
              draftValue={draftLead.title}
              editing={isEditing}
              onChange={handleChange}
            />

            <Field
              label="Company Name"
              name="company"
              value={lead.company}
              draftValue={draftLead.company}
              editing={isEditing}
              onChange={handleChange}
            />

            <Field
              label="Contact Person"
              name="contactPerson"
              value={lead.contactPerson}
              draftValue={draftLead.contactPerson}
              editing={isEditing}
              onChange={handleChange}
            />

            <Field
              label="Email"
              name="email"
              type="email"
              value={lead.email}
              draftValue={draftLead.email}
              editing={isEditing}
              onChange={handleChange}
            />

            <Field
              label="Phone"
              name="phone"
              type="tel"
              value={lead.phone}
              draftValue={draftLead.phone}
              editing={isEditing}
              onChange={handleChange}
            />

            <Field
              label="Required Service"
              name="requiredService"
              value={lead.requiredService}
              draftValue={draftLead.requiredService}
              editing={isEditing}
              onChange={handleChange}
            />

            <Field
              label="Lead Source"
              name="leadSource"
              value={lead.leadSource}
              draftValue={draftLead.leadSource}
              editing={isEditing}
              onChange={handleChange}
            />

            <SelectField
              label="Priority"
              name="priority"
              value={lead.priority}
              draftValue={draftLead.priority}
              editing={isEditing}
              onChange={handleChange}
              options={['Low', 'Medium', 'High']}
            />

            <Field
              label="Expected Revenue"
              name="expectedRevenue"
              value={lead.expectedRevenue}
              draftValue={draftLead.expectedRevenue}
              editing={isEditing}
              onChange={handleChange}
            />

            <Field
              label="Expected Closing Date"
              name="expectedClosingDate"
              value={lead.expectedClosingDate}
              draftValue={draftLead.expectedClosingDate}
              editing={isEditing}
              onChange={handleChange}
            />

            <Field
              label="Starting Date"
              name="startingDate"
              value={lead.startingDate}
              draftValue={draftLead.startingDate}
              editing={isEditing}
              onChange={handleChange}
            />

            <Field
              label="Next Follow-up Date"
              name="followUpDate"
              value={lead.followUpDate}
              draftValue={draftLead.followUpDate}
              editing={isEditing}
              onChange={handleChange}
            />

            <Field
              label="Assigned Person"
              name="assignedPerson"
              value={lead.assignedPerson}
              draftValue={draftLead.assignedPerson}
              editing={isEditing}
              onChange={handleChange}
            />

            <SelectField
              label="Lead Status"
              name="status"
              value={lead.status}
              draftValue={draftLead.status}
              editing={isEditing}
              onChange={handleChange}
              options={[
                'New',
                'Contacted',
                'Requirement Received',
                'Quotation Sent',
                'Negotiation',
                'Won',
                'Lost',
              ]}
            />
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <TextAreaSection
            title="Requirement Summary"
            name="requirementSummary"
            value={lead.requirementSummary}
            draftValue={draftLead.requirementSummary}
            editing={isEditing}
            onChange={handleChange}
          />

          <TextAreaSection
            title="Internal Remarks"
            name="internalRemarks"
            value={lead.internalRemarks}
            draftValue={draftLead.internalRemarks}
            editing={isEditing}
            onChange={handleChange}
          />
        </section>

        {isEditing && draftLead.status === 'Lost' && (
          <TextAreaSection
            title="Lost Reason"
            name="lostReason"
            value={lead.lostReason}
            draftValue={draftLead.lostReason}
            editing={isEditing}
            onChange={handleChange}
            required
          />
        )}

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <Paperclip size={19} />
            Attachments
          </h3>

          {isEditing ? (
            <input
              type="file"
              name="attachment"
              onChange={handleChange}
              className="mt-4 w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500"
            />
          ) : (
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
              <FileText size={20} className="text-[#795579]" />
              <span className="text-sm text-slate-600">
                {lead.attachment}
              </span>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <FileText size={19} className="text-[#795579]" />
            Related Quotations
          </h3>

          <div className="mt-5 space-y-4">
            {quotations.map((quotation) => (
              <div
                key={quotation.number}
                className="rounded-xl bg-slate-50 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-800">
                      {quotation.number}
                    </p>

                    <p className="mt-1 text-sm text-slate-600">
                      {quotation.service}
                    </p>
                  </div>

                  <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700">
                    {quotation.status}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                  <Info label="Amount" value={quotation.amount} />
                  <Info label="Created" value={quotation.createdDate} />
                  <Info label="Valid Until" value={quotation.validUntil} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {currentUserRole === 'CEO_ADMIN' && (
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
              <History size={19} className="text-[#795579]" />
              Audit History
            </h3>

            <div className="mt-5 space-y-5">
              {auditHistory.map((item) => (
                <div
                  key={`${item.action}-${item.date}`}
                  className="flex gap-3"
                >
                  <div className="mt-1 h-2.5 w-2.5 rounded-full bg-[#795579]" />

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {item.action}
                    </p>

                    <p className="mt-1 text-sm text-slate-600">
                      {item.oldValue} to {item.newValue}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      By {item.user} - {item.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800">
            Activity History
          </h3>

          <div className="mt-5 space-y-5">
            <Activity text="Lead created" date="20 March 2026" />
            <Activity text="Requirement updated" date="21 March 2026" />
            <Activity
              text="Quotation discussion completed"
              date="22 March 2026"
            />
          </div>
        </section>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = 'text',
  value,
  draftValue,
  editing,
  onChange,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      {editing ? (
        <input
          name={name}
          type={type}
          value={draftValue || ''}
          onChange={onChange}
          className="w-full rounded-xl border border-[#d9b8d5] bg-[#fffaff] px-4 py-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-[#f3e9f2]"
        />
      ) : (
        <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          {value || '-'}
        </p>
      )}
    </div>
  );
}

function SelectField({
  label,
  name,
  value,
  draftValue,
  editing,
  onChange,
  options,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      {editing ? (
        <select
          name={name}
          value={draftValue}
          onChange={onChange}
          className="w-full rounded-xl border border-[#d9b8d5] bg-[#fffaff] px-4 py-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-[#f3e9f2]"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          {value || '-'}
        </p>
      )}
    </div>
  );
}

function TextAreaSection({
  title,
  name,
  value,
  draftValue,
  editing,
  onChange,
  required = false,
}) {
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-800">
        {title}
      </h3>

      {editing ? (
        <textarea
          name={name}
          value={draftValue || ''}
          onChange={onChange}
          required={required}
          rows={5}
          className="mt-4 w-full resize-none rounded-xl border border-[#d9b8d5] bg-[#fffaff] px-4 py-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-[#f3e9f2]"
        />
      ) : (
        <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
          {value || '-'}
        </p>
      )}
    </section>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-slate-400">{label}</p>
      <p className="mt-1 font-semibold text-slate-700">{value}</p>
    </div>
  );
}

function Activity({ text, date }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-2.5 w-2.5 rounded-full bg-[#795579]" />

      <div>
        <p className="text-sm font-medium text-slate-700">{text}</p>

        <p className="mt-1 flex items-center gap-2 text-xs text-slate-400">
          <CalendarDays size={13} />
          {date}
        </p>
      </div>
    </div>
  );
}

export default LeadDetails;
