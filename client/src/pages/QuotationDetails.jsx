import { ArrowLeft, Edit3 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useQuotations } from '../context/QuotationContext.jsx';

function QuotationDetails() {
  const { id } = useParams();
  const { getQuotationById } = useQuotations();
  const quotation = getQuotationById(id);
  if (!quotation) return <div className="rounded-2xl bg-white p-6 text-slate-600">Quotation not found.</div>;
  return <div className="mx-auto max-w-4xl space-y-6"><div className="flex items-center justify-between"><div className="flex items-center gap-4"><Link to="/quotations"><ArrowLeft size={20}/></Link><div><p className="text-sm text-slate-400">Sales / Quotations</p><h2 className="text-2xl font-bold text-slate-800">{quotation.number}</h2></div></div><button className="flex items-center gap-2 rounded-xl bg-[#795579] px-4 py-3 text-sm text-white"><Edit3 size={17}/> Edit</button></div><div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"><div className="grid gap-5 md:grid-cols-2"><Info label="Customer" value={quotation.customer}/><Info label="Service" value={quotation.service}/><Info label="Total" value={quotation.total}/><Info label="Status" value={quotation.status}/><Info label="Valid Until" value={quotation.validUntil}/></div></div></div>;
}
function Info({ label, value }) { return <div><p className="text-sm text-slate-400">{label}</p><p className="mt-2 font-semibold text-slate-700">{value || '-'}</p></div>; }
export default QuotationDetails;
