import { Bell } from 'lucide-react';

function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-100 bg-white px-8">
      <div>
        <p className="text-sm text-slate-400">Welcome back</p>

        <h1 className="text-xl font-bold text-slate-800">
          Good morning, Admin
        </h1>
      </div>

      <div className="flex items-center gap-5">
        <button
          type="button"
          className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-50"
          aria-label="Open notifications"
        >
          <Bell size={21} strokeWidth={1.8} />

          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#795579]" />
        </button>

        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-[#ead8e7] font-bold text-[#795579]">
            A
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Admin User
            </p>

            <p className="text-xs text-slate-400">
              CEO / Admin
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;