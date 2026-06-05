import { Link } from "react-router-dom";
import ModeToggle from "../components/theme/ModeToggle";

function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="flex items-center justify-end p-6">
        <ModeToggle />
      </header>

      <main className="flex min-h-[calc(100vh-88px)] items-center justify-center px-6">
        <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Login
          </h1>

          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Login page placeholder
          </p>

          <Link
            to="/app"
            className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
          >
            Enter app
          </Link>
        </div>
      </main>
    </div>
  );
}

export default LoginPage;
