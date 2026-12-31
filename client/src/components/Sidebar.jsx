import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  BarChart3,
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  FileText,
  Kanban,
  LayoutDashboard,
  ListChecks,
  Settings,
  UserRound,
  Users,
} from "lucide-react";

const menuGroups = [
  {
    title: "CRM",
    items: [
      { label: "Leads", path: "/leads", icon: UserRound },
      { label: "Clients", path: "/clients", icon: Users },
      { label: "Pipeline", path: "/pipeline", icon: Kanban },
    ],
  },
  {
    title: "Sales",
    items: [
      { label: "Quotations", path: "/quotations", icon: FileText },
      { label: "Activities", path: "/activities", icon: ListChecks },
      { label: "Meetings", path: "/meetings", icon: CalendarDays },
    ],
  },
  {
    title: "Administration",
    items: [
      { label: "Users", path: "/users", icon: Users },
      { label: "Settings", path: "/settings", icon: Settings },
    ],
  },
];

const linkClass = ({ isActive }) =>
  `mb-1 flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
    isActive
      ? "bg-[#795579] font-medium text-white"
      : "text-slate-500 hover:bg-[#faf5fa] hover:text-[#795579]"
  }`;

function Sidebar() {
  const [openGroup, setOpenGroup] = useState("CRM");

  const toggleGroup = (groupTitle) => {
    setOpenGroup((currentGroup) =>
      currentGroup === groupTitle ? null : groupTitle,
    );
  };

  return (
   <aside className="flex h-screen w-64 shrink-0 flex-col overflow-y-auto border-r border-slate-100 bg-white px-4 py-6">
      <div className="mb-10 flex items-center px-3">
        <img
          src="/images/naval-software-logo.png"
          alt="Naval Software"
          className="h-14 w-auto object-contain"
        />
      </div>
      <nav className="flex-1">
        <NavLink to="/" end className={linkClass}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        {menuGroups.map((group) => {
          const isOpen = openGroup === group.title;

          return (
            <div key={group.title} className="mt-6">
              <button
                type="button"
                onClick={() => toggleGroup(group.title)}
                className="flex w-full items-center justify-between px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400"
              >
                <span>{group.title}</span>

                {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>

              {isOpen && (
                <div className="mt-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;

                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        className={linkClass}
                      >
                        <Icon size={18} />
                        {item.label}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        <div className="mt-6">
          <NavLink to="/reports" className={linkClass}>
            <BarChart3 size={18} />
            Reports
          </NavLink>

          <NavLink to="/notifications" className={linkClass}>
            <Bell size={18} />
            Notifications
          </NavLink>
        </div>
      </nav>

      <div className="flex items-center gap-3 border-t border-slate-100 px-3 pt-5">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-[#ead8e7] font-bold text-[#795579]">
          A
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-800">Admin User</p>

          <p className="text-xs text-slate-400">CEO / Admin</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
