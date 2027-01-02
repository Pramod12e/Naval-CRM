import { useState } from 'react';
import { ArrowLeft, Paperclip, Save } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useLeads } from '../context/LeadContext.jsx';

const initialForm = {
  title: '',
  companyName: '',
  contactPerson: '',
  email: '',
  phone: '',
  requiredService: '',
  leadSource: '',
  priority: 'Medium',
  expectedRevenue: '',
  expectedClosingDate: '',
  startingDate: '',
  followUpDate: '',
  assignedPerson: 'Business Team Head',
  status: 'New',
  requirementSummary: '',
  internalRemarks: '',
  lostReason: '',
  attachment: null,
};

function AddLead() {
  const { addLead } = useLeads();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value, files } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    addLead({
      ...form,
      company: form.companyName,
      attachment: form.attachment?.name || '',
    });

    alert('Lead added successfully.');
    navigate('/leads');
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/leads"
          className="rounded-xl p-2 text-slate-500 hover:bg-white hover:text-[#795579]"
        >
          <ArrowLeft size={20} />
        </Link>

        <div>
          <p className="text-sm text-slate-400">CRM / Leads</p>

          <h2 className="mt-1 text-2xl font-bold text-slate-800">
            Add New Lead
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Add complete information about the potential customer.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800">
            Basic Information
          </h3>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <FormField
              label="Lead Title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Example: Mobile App Development"
              required
            />

            <FormField
              label="Company Name"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              placeholder="Enter company name"
              required
            />

            <FormField
              label="Contact Person"
              name="contactPerson"
              value={form.contactPerson}
              onChange={handleChange}
              placeholder="Enter contact person"
              required
            />

            <FormField
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="customer@example.com"
              required
            />

            <FormField
              label="Phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              required
            />

            <FormField
              label="Required Service"
              name="requiredService"
              value={form.requiredService}
              onChange={handleChange}
              placeholder="Example: CRM Development"
              required
            />

            <SelectField
              label="Lead Source"
              name="leadSource"
              value={form.leadSource}
              onChange={handleChange}
              options={[
                'Website',
                'LinkedIn',
                'Referral',
                'Email',
                'Phone',
                'WhatsApp',
                'Other',
              ]}
            />

            <SelectField
              label="Priority"
              name="priority"
              value={form.priority}
              onChange={handleChange}
              options={['Low', 'Medium', 'High']}
            />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800">
            Business Details
          </h3>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <FormField
              label="Expected Revenue"
              name="expectedRevenue"
              type="number"
              value={form.expectedRevenue}
              onChange={handleChange}
              placeholder="Example: 1250000"
            />

            <FormField
              label="Expected Closing Date"
              name="expectedClosingDate"
              type="date"
              value={form.expectedClosingDate}
              onChange={handleChange}
            />

            <FormField
              label="Starting Date"
              name="startingDate"
              type="date"
              value={form.startingDate}
              onChange={handleChange}
            />

            <FormField
              label="Next Follow-up Date"
              name="followUpDate"
              type="date"
              value={form.followUpDate}
              onChange={handleChange}
            />

            <SelectField
              label="Assigned Person"
              name="assignedPerson"
              value={form.assignedPerson}
              onChange={handleChange}
              options={['Business Team Head', 'CEO/Admin']}
            />

            <SelectField
              label="Lead Status"
              name="status"
              value={form.status}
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

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800">
            Requirements and Remarks
          </h3>

          <div className="mt-5 space-y-5">
            <TextAreaField
              label="Requirement Summary"
              name="requirementSummary"
              value={form.requirementSummary}
              onChange={handleChange}
              placeholder="Write a short summary of the client requirement..."
            />

            <TextAreaField
              label="Internal Remarks"
              name="internalRemarks"
              value={form.internalRemarks}
              onChange={handleChange}
              placeholder="Add internal notes for the business team..."
            />

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <Paperclip size={16} />
                Attachment
              </label>

              <input
                type="file"
                name="attachment"
                onChange={handleChange}
                className="w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500"
              />
            </div>

            {form.status === 'Lost' && (
              <TextAreaField
                label="Lost Reason"
                name="lostReason"
                value={form.lostReason}
                onChange={handleChange}
                placeholder="Explain why this lead was lost..."
                required
              />
            )}
          </div>
        </section>

        <div className="flex justify-end gap-3">
          <Link
            to="/leads"
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-[#795579] px-5 py-3 text-sm font-medium text-white hover:bg-[#674766]"
          >
            <Save size={17} />
            Save Lead
          </button>
        </div>
      </form>
    </div>
  );
}

function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none focus:border-[#795579] focus:ring-2 focus:ring-[#f3e9f2]"
      />
    </div>
  );
}

function SelectField({ label, name, value, onChange, options }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-[#795579] focus:ring-2 focus:ring-[#f3e9f2]"
      >
        <option value="">Select {label}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function TextAreaField({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={4}
        className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none focus:border-[#795579] focus:ring-2 focus:ring-[#f3e9f2]"
      />
    </div>
  );
}

export default AddLead;
