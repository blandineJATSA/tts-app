import { Link } from "react-router-dom";
import ModeToggle from "../components/theme/ModeToggle";

function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="flex items-center justify-end p-6">
        <ModeToggle />
      </header>

      <main className="flex min-h-[calc(100vh-88px)] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
          TTS Studio
        </h1>

        <p className="mt-4 max-w-xl text-slate-600 dark:text-slate-300">
          Generate realistic voice-overs with AI.
        </p>

        <div className="mt-8 flex gap-4">
          <Link
            to="/login"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
          >
            Login
          </Link>

          <Link
            to="/app"
            className="rounded-lg border border-slate-300 px-5 py-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Try app
          </Link>
        </div>
      </main>
    </div>
  );
}

export default LandingPage;
