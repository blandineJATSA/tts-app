import AudioPlayer from "../../components/tts/AudioPlayer";

function GeneratorPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Generator
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Create AI voice-over from your script.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Script
          </h2>

          <textarea
            placeholder="Write your script here..."
            className="mt-4 min-h-48 w-full rounded-xl border border-slate-200 bg-white p-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />

          <button className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700">
            Generate voice
          </button>
        </section>

        <section>
          <AudioPlayer
            src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
            title="Génération du 14 mars"
          />
        </section>
      </div>
    </div>
  );
}

export default GeneratorPage;
