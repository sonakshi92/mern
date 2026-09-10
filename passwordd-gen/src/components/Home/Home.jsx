import React from 'react';

const features = [
  {
    title: 'Smart Passwords',
    description: 'Generate strong, unique passwords tailored for every account in seconds.',
    icon: '🔐',
  },
  {
    title: 'Custom Settings',
    description: 'Choose length, symbols, numbers, and uppercase options to match your needs.',
    icon: '⚙️',
  },
  {
    title: 'Instant Copy',
    description: 'Copy your secure password with one click and keep moving without friction.',
    icon: '📋',
  },
];

const stats = [
  { label: 'Passwords Generated', value: '2.4M+' },
  { label: 'Active Users', value: '120K+' },
  { label: 'Security Score', value: '99.9%' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.28),_transparent_50%)]" />

      {/* <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-lg font-bold shadow-lg shadow-blue-500/40">
            P
          </div>
          <div>
            <p className="text-lg font-semibold tracking-wide">PassGen</p>
          </div>
        </div>

        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a href="#features" className="transition hover:text-white">Features</a>
          <a href="#security" className="transition hover:text-white">Security</a>
          <a href="#pricing" className="transition hover:text-white">Pricing</a>
        </nav>

        <button className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400 hover:text-white">
          Login
        </button>
      </header> */}

      <main className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-8">
        <section className="grid items-center gap-12 py-10 lg:grid-cols-2 lg:py-16">
          <div>
            <span className="inline-flex items-center rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
              Secure by default
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Build stronger passwords in a click.
            </h1>

            <p className="mt-6 max-w-xl text-lg text-slate-300">
              Generate safe, unique passwords for every account with customizable strength settings,
              instant copy options, and advanced security checks.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:scale-[1.02]">
                Generate Password
              </button>
              <button className="rounded-full border border-slate-700 bg-slate-900 px-6 py-3 font-semibold text-white transition hover:border-slate-500 hover:bg-slate-800">
                View Demo
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-8">
              {stats.map((item) => (
                <div key={item.label}>
                  <p className="text-2xl font-bold text-white">{item.value}</p>
                  <p className="text-sm text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-sm">
              <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-300">
                    Strong
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-lg font-medium tracking-[0.12em] text-cyan-300">
                    F8!mK@2#pQ7xL
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-slate-900 p-3">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Length</p>
                      <p className="mt-2 text-xl font-bold text-white">16</p>
                    </div>
                    <div className="rounded-xl bg-slate-900 p-3">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Charset</p>
                      <p className="mt-2 text-xl font-bold text-white">All</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-slate-300">
                      <span>Password strength</span>
                      <span className="font-medium text-emerald-300">Excellent</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
                    </div>
                  </div>

                  <button className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:brightness-110">
                    Copy Password
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mt-8 py-12">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Features</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Everything you need to stay secure</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-left shadow-lg shadow-slate-950/30 transition hover:-translate-y-1 hover:border-cyan-500/40"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
