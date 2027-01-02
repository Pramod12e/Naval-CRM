import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Plus,
  Target,
  TrendingUp,
  UserRound,
} from 'lucide-react';

const summaryCards = [
  {
    title: 'My Leads',
    value: '32',
    icon: UserRound,
    color: 'bg-[#f3e9f2] text-[#795579]',
  },
  {
    title: 'Active Opportunities',
    value: '14',
    icon: Target,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Pending Quotations',
    value: '6',
    icon: FileText,
    color: 'bg-orange-50 text-orange-600',
  },
  {
    title: "Today's Follow-ups",
    value: '8',
    icon: Clock3,
    color: 'bg-yellow-50 text-yellow-600',
  },
];

const pipelineStages = [
  ['New', 8, 'bg-slate-400'],
  ['Contacted', 6, 'bg-blue-500'],
  ['Requirement', 5, 'bg-yellow-500'],
  ['Quotation', 4, 'bg-purple-500'],
  ['Negotiation', 3, 'bg-orange-500'],
  ['Won', 5, 'bg-green-500'],
];

const followUps = [
  ['TechNova Solutions', 'Discuss quotation', 'Today, 11:30 AM'],
  ['BrightApps Pvt Ltd', 'Collect requirements', 'Today, 3:00 PM'],
  ['BluePeak Technologies', 'Send project update', 'Tomorrow, 10:00 AM'],
];

const activities = [
  ['Quotation created for TechNova Solutions', '10 minutes ago'],
  ['Requirement updated for BrightApps', '1 hour ago'],
  ['Meeting completed with BluePeak', '3 hours ago'],
];

function BusinessDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-400">Business Workspace</p>

          <h2 className="mt-1 text-2xl font-bold text-slate-800">
            Business Team Dashboard
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Manage your leads, opportunities, and daily business activities.
          </p>
        </div>

        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#795579] px-4 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#674766]"
        >
          <Plus size={18} />
          Add Lead
        </button>
      </div>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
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

                  <h3 className="mt-3 text-2xl font-bdadsold text-slate-800">
                    {card.value}
                  </h3>
                </div>

                <div
                  className={`grid h-11 w-11 place-items-center rounded-xl ${card.color}`}
                >
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-400">
                Requires your attention
              </p>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <TrendingUp size={20} className="text-green-600" />

            <div>
              <h3 className="font-semibold text-slate-800">
                Monthly Target Progress
              </h3>

              <p className="text-sm text-slate-400">
                Your current revenue progress
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-slate-800">₹18.6L</p>

              <p className="mt-1 text-sm text-slate-400">
                Target: ₹25L
              </p>
            </div>

            <p className="text-sm font-semibold text-green-600">74.4%</p>
          </div>

          <div className="mt-4 h-3 rounded-full bg-slate-100">
            <div className="h-3 w-[74%] rounded-full bg-green-500" />
          </div>
        </div>

        <div className="rounded-2xl border border-orange-100 bg-orange-50 p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <AlertTriangle size={20} className="text-orange-600" />

            <div>
              <h3 className="font-semibold text-slate-800">
                Urgent Alerts
              </h3>

              <p className="text-sm text-slate-500">
                Items that need immediate attention
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div className="rounded-xl bg-white p-4">
              <p className="text-sm font-semibold text-slate-800">
                BluePeak Technologies
              </p>

              <p className="mt-1 text-xs text-orange-700">
                Follow-up overdue by 2 days
              </p>
            </div>

            <div className="rounded-xl bg-white p-4">
              <p className="text-sm font-semibold text-slate-800">
                NextGen Systems
              </p>

              <p className="mt-1 text-xs text-orange-700">
                Quotation expires tomorrow
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">
          <h3 className="font-semibold text-slate-800">
            My Sales Pipeline
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Track your opportunities by stage
          </p>

          <div className="mt-6 space-y-5">
            {pipelineStages.map(([stage, count, color]) => (
              <div key={stage}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-600">{stage}</span>

                  <span className="font-semibold text-slate-800">
                    {count}
                  </span>
                </div>

                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className={`h-2 rounded-full ${color}`}
                    style={{ width: `${count * 10}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <CalendarDays size={20} className="text-[#795579]" />

            <div>
              <h3 className="font-semibold text-slate-800">
                Upcoming Meetings
              </h3>

              <p className="text-sm text-slate-400">
                Your next meetings
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {[
              ['ABC Technologies', 'Today, 11:30 AM'],
              ['Nova Digital', 'Tomorrow, 2:00 PM'],
              ['BrightApps', 'Friday, 4:30 PM'],
            ].map(([client, time]) => (
              <div key={client} className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-800">
                  {client}
                </p>

                <p className="mt-1 text-xs text-slate-400">{time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <Clock3 size={20} className="text-orange-500" />

            <div>
              <h3 className="font-semibold text-slate-800">
                Today’s Follow-ups
              </h3>

              <p className="text-sm text-slate-400">
                Tasks that need your attention
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {followUps.map(([client, task, time]) => (
              <div
                key={client}
                className="flex items-center justify-between rounded-xl bg-slate-50 p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {client}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">{task}</p>

                  <p className="mt-1 text-xs text-slate-400">{time}</p>
                </div>

                <button
                  type="button"
                  className="rounded-lg px-3 py-2 text-xs font-medium text-[#795579] hover:bg-[#f3e9f2]"
                >
                  Open
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={20} className="text-green-600" />

            <div>
              <h3 className="font-semibold text-slate-800">
                Recent Activities
              </h3>

              <p className="text-sm text-slate-400">
                Your latest business updates
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {activities.map(([title, time]) => (
              <div key={title} className="flex gap-3">
                <div className="mt-1 h-2.5 w-2.5 rounded-full bg-[#795579]" />

                <div>
                  <p className="text-sm font-medium text-slate-700">
                    {title}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default BusinessDashboard;