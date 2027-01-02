import { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuotations } from '../context/QuotationContext.jsx';

function AddQuotation() {
  const { addQuotation } = useQuotations();
  const navigate = useNavigate();
  const [form, setForm] = useState({ customer: '', service: '', amount: '', discount: '0', tax: '0', validUntil: '', status: 'Draft' });
  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = (event) => { event.preventDefault(); const amount = Number(form.amount || 0); const discount = Number(form.discount || 0); const tax = Number(form.tax || 0); addQuotation({ ...form, total: `₹${(amount - discount + tax).toLocaleString('en-IN')}` }); navigate('/quotations'); };
  return <div className="mx-auto max-w-4xl space-y-6"><div className="flex items-center gap-4"><Link to="/quotations" className="rounded-xl p-2 text-slate-500"><ArrowLeft size={20}/></Link><div><p className="text-sm text-slate-400">Sales / Quotations</p><h2 className="mt-1 text-2xl font-bold text-slate-800">New Quotation</h2></div></div><form onSubmit={submit} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"><div className="grid gap-5 md:grid-cols-2">{[['customer','Customer'],['service','Service'],['amount','Base Amount'],['discount','Discount'],['tax','Tax'],['validUntil','Valid Until']].map(([name,label]) => <label key={name} className="text-sm font-medium text-slate-700">{label}<input name={name} type={name === 'validUntil' ? 'date' : name === 'amount' || name === 'discount' || name === 'tax' ? 'number' : 'text'} value={form[name]} onChange={change} required={name === 'customer' || name === 'service' || name === 'amount'} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-[#795579]"/></label>)}</div><button className="mt-6 flex items-center gap-2 rounded-xl bg-[#795579] px-5 py-3 text-sm font-medium text-white"><Save size={17}/> Save Draft</button></form></div>;
}
export default AddQuotation;
