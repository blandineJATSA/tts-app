import { Outlet, NavLink } from "react-router-dom";
import ModeToggle from "../theme/ModeToggle";

function ProtectedLayout() {
  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
    }`;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="flex">
        <aside className="hidden min-h-screen w-64 flex-col border-r border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 md:flex">
          <h1 className="mb-8 text-xl font-bold text-slate-900 dark:text-white">
            TTS Studio
          </h1>

          <nav className="flex flex-col gap-2">
            <NavLink to="/app" end className={navLinkClass}>
              Generator
            </NavLink>

            <NavLink to="/app/voices" className={navLinkClass}>
              Voices
            </NavLink>

            <NavLink to="/app/history" className={navLinkClass}>
              History
            </NavLink>

            <NavLink to="/app/settings" className={navLinkClass}>
              Settings
            </NavLink>
          </nav>

          <div className="mt-auto">
            <ModeToggle />
          </div>
        </aside>

        <main className="flex-1 p-6">
          <div className="mb-6 flex justify-end md:hidden">
            <ModeToggle />
          </div>

          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default ProtectedLayout;
