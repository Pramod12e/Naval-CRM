import {
  AlertTriangle,
  ArrowUpRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  Clock3,
  DollarSign,
  FileText,
  Target,
  Users,
} from 'lucide-react';

const summaryCards = [
  {
    title: 'Total Leads',
    value: '128',
    change: '+12.5%',
    icon: Users,
    color: 'bg-[#f3e9f2] text-[#795579]',
  },
  {
    title: 'Active Deals',
    value: '24',
    change: '+8.2%',
    icon: Target,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Won This Month',
    value: '12',
    change: '+18.4%',
    icon: CheckCircle2,
    color: 'bg-green-50 text-green-600',
  },
  {
    title: 'Revenue Generated',
    value: '₹18.6L',
    change: '+21.6%',
    icon: DollarSign,
    color: 'bg-orange-50 text-orange-600',
  },
  {
    title: 'Expected Revenue',
    value: '₹42.8L',
    change: '+14.8%',
    icon: Target,
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    title: 'Win/Loss Ratio',
    value: '68%',
    change: '+5.4%',
    icon: CheckCircle2,
    color: 'bg-teal-50 text-teal-600',
  },
];

const pipelineData = [
  { name: 'New', count: 18, color: 'bg-slate-400' },
  { name: 'Contacted', count: 14, color: 'bg-blue-500' },
  { name: 'Requirement', count: 11, color: 'bg-yellow-500' },
  { name: 'Quotation', count: 8, color: 'bg-purple-500' },
  { name: 'Negotiation', count: 6, color: 'bg-orange-500' },
  { name: 'Won', count: 12, color: 'bg-green-500' },
];

const opportunities = [
  ['TechNova Solutions', 'Mobile Application', '₹12.5L', 'Negotiation'],
  ['BrightApps Pvt Ltd', 'CRM Development', '₹8.2L', 'Quotation Sent'],
  ['BluePeak Technologies', 'Website Development', '₹6.8L', 'Requirement'],
];

const activities = [
  ['Quotation sent to TechNova Solutions', '10 minutes ago', 'Quotation'],
  ['Requirement added for BrightApps', '1 hour ago', 'Requirement'],
  ['Follow-up overdue for BluePeak', '3 hours ago', 'Alert'],
];

function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-slate-400">CEO Overview</p>

        <h2 className="mt-1 text-2xl font-bold text-slate-800">
          Business Dashboard
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Get a complete view of your company’s business performance.
        </p>
      </div>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{card.title}</p>

                  <h3 className="mt-3 text-2xl font-bold text-slate-800">
                    {card.value}
                  </h3>
                </div>

                <div
                  className={`grid h-11 w-11 place-items-center rounded-xl ${card.color}`}
                >
                  <Icon size={21} />
                </div>
              </div>

              <div className="mt-4 flex items-center gap-1 text-xs font-medium text-green-600">
                <ArrowUpRight size={14} />
                {card.change}

                <span className="font-normal text-slate-400">
                  from last month
                </span>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-800">
                Monthly Revenue
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Revenue generated during the last six months
              </p>
            </div>

            <select className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-500 outline-none">
              <option>Last 6 months</option>
              <option>This year</option>
            </select>
          </div>

          <div className="mt-8 flex h-56 items-end justify-between gap-4 border-b border-slate-100 px-2">
            {[
              ['Oct', '45%'],
              ['Nov', '58%'],
              ['Dec', '42%'],
              ['Jan', '70%'],
              ['Feb', '64%'],
              ['Mar', '88%'],
            ].map(([month, height]) => (
              <div
                key={month}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <div
                  className="w-full max-w-10 rounded-t-lg bg-[#b88bb2]"
                  style={{ height }}
                />

                <span className="pb-3 text-xs text-slate-400">{month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-slate-800">Sales Pipeline</h3>

          <p className="mt-1 text-sm text-slate-400">
            Current deals by stage
          </p>

          <div className="mt-6 space-y-5">
            {pipelineData.map((stage) => (
              <div key={stage.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-600">{stage.name}</span>

                  <span className="font-semibold text-slate-800">
                    {stage.count}
                  </span>
                </div>

                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className={`h-2 rounded-full ${stage.color}`}
                    style={{ width: `${stage.count * 6}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <FileText className="text-[#795579]" size={21} />

            <div>
              <h3 className="font-semibold text-slate-800">
                Pending Quotations
              </h3>

              <p className="text-sm text-slate-400">
                Quotations requiring attention
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {opportunities.slice(0, 2).map(([company, project, value, status]) => (
              <div
                key={company}
                className="flex items-center justify-between rounded-xl bg-slate-50 p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {company}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {project} · {value}
                  </p>
                </div>

                <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-600">
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-orange-500" size={21} />

            <div>
              <h3 className="font-semibold text-slate-800">
                Overdue Follow-ups
              </h3>

              <p className="text-sm text-slate-400">
                Items that need immediate attention
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {[
              ['BluePeak Technologies', 'Follow-up overdue by 2 days'],
              ['NextGen Systems', 'Quotation follow-up due today'],
            ].map(([company, message]) => (
              <div
                key={company}
                className="rounded-xl border border-orange-100 bg-orange-50 p-4"
              >
                <p className="text-sm font-semibold text-slate-800">
                  {company}
                </p>

                <p className="mt-1 text-xs text-orange-700">{message}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <Target className="text-[#795579]" size={21} />

            <div>
              <h3 className="font-semibold text-slate-800">
                Top Active Opportunities
              </h3>

              <p className="text-sm text-slate-400">
                Deals with the highest expected value
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {opportunities.map(([company, project, value, status]) => (
              <div
                key={company}
                className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {company}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">{project}</p>
                </div>

                <div className="text-right">
                  <p className="text-sm font-bold text-slate-800">{value}</p>

                  <p className="mt-1 text-xs text-slate-400">{status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <Bell className="text-[#795579]" size={21} />

            <div>
              <h3 className="font-semibold text-slate-800">
                Important Notifications
              </h3>

              <p className="text-sm text-slate-400">
                Recent business updates
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {activities.map(([title, time, type]) => (
              <div key={title} className="flex gap-3">
                <div className="mt-1 h-2.5 w-2.5 rounded-full bg-[#795579]" />

                <div>
                  <p className="text-sm font-medium text-slate-700">
                    {title}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {type} · {time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <CalendarDays className="text-[#795579]" size={21} />

          <div>
            <h3 className="font-semibold text-slate-800">
              Upcoming Meetings
            </h3>

            <p className="text-sm text-slate-400">
              Important meetings scheduled with clients
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {[
            ['ABC Technologies', 'Today, 11:30 AM'],
            ['Nova Digital', 'Tomorrow, 2:00 PM'],
            ['BrightApps', 'Friday, 4:30 PM'],
          ].map(([client, time]) => (
            <div
              key={client}
              className="flex items-center gap-3 rounded-xl bg-slate-50 p-4"
            >
              <CalendarDays size={18} className="text-[#795579]" />

              <div>
                <p className="text-sm font-medium text-slate-800">{client}</p>

                <p className="mt-1 text-xs text-slate-400">{time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;