

export default function About() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-300">
              About us
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              A smarter way to create secure passwords.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              We build a modern password generator that helps people create strong,
              unique credentials quickly and easily. Security should feel simple,
              reliable, and accessible for everyone.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                Generate password
              </button>
              <button className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-500 hover:bg-slate-800">
                Learn more
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-500/10">
            <div className="rounded-2xl border border-cyan-500/20 bg-slate-950 p-5">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-300">Password profile</span>
                <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-300">
                  Strong
                </span>
              </div>

              <div className="rounded-xl bg-slate-900 p-4 text-lg font-mono tracking-wider text-cyan-300">
                P!r7@v3D#8z
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
