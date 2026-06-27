export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-white font-sans antialiased overflow-x-hidden">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <img src="/logo.png" alt="SonoLab" className="h-7 w-7 md:h-8 md:w-8" />
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-fuchsia-500 to-violet-500 bg-clip-text text-transparent">SonoLab</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#studio" className="hover:text-white transition-colors">Studio</a>
            <a href="#workflow" className="hover:text-white transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <a href="#" className="px-5 py-2 rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 text-sm font-semibold shadow-lg shadow-fuchsia-900/40 hover:shadow-fuchsia-700/50 hover:scale-105 transition-all duration-200">
            Launch Studio
          </a>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative max-w-7xl mx-auto px-6 pt-24 pb-32 text-center">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-fuchsia-600/20 rounded-full blur-[140px] -z-10" />
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-fuchsia-300 mb-6">
          🎛️ Craft sound from scratch — no presets, all you
        </span>
        <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6">
          Build beats from
          <span className="block bg-gradient-to-r from-fuchsia-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
            your own sound up.
          </span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-zinc-400 mb-10">
          Sculpt your own synths, design custom drum hits, lay down basslines, and stack
          layers on an intuitive grid. No pre-loaded riffs — every sound is genuinely yours.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#" className="px-8 py-4 rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 font-semibold shadow-xl shadow-fuchsia-900/40 hover:scale-105 transition-all duration-200">
            Start Making Beats
          </a>
          <a href="#workflow" className="px-8 py-4 rounded-full bg-white/5 border border-white/15 font-semibold hover:bg-white/10 hover:scale-105 transition-all duration-200">
            See how it works
          </a>
        </div>

        {/* Mock sequencer */}
        <div className="mt-20 max-w-4xl mx-auto rounded-2xl bg-zinc-900/70 border border-white/10 p-6 shadow-2xl shadow-black/50">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-xs text-zinc-500 font-mono">untitled_groove.son — 120 BPM</span>
          </div>
          {[
            { name: "Kick", color: "bg-fuchsia-500", pattern: [1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0] },
            { name: "Snare", color: "bg-violet-500", pattern: [0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0] },
            { name: "Hat", color: "bg-cyan-400", pattern: [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0] },
            { name: "Bass", color: "bg-emerald-400", pattern: [1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,0] },
          ].map((row) => (
            <div key={row.name} className="flex items-center gap-3 mb-2 last:mb-0">
              <span className="w-12 text-right text-xs font-medium text-zinc-400">{row.name}</span>
              <div className="flex gap-1 flex-1">
                {row.pattern.map((on, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-7 rounded-md transition-all ${
                      on ? `${row.color} shadow-lg` : "bg-white/5"
                    } ${i % 4 === 0 ? "ring-1 ring-white/10" : ""}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </header>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Everything to design your sound</h2>
          <p className="text-zinc-400 max-w-xl mx-auto">A full sound-design toolkit wrapped in an interface anyone can pick up in minutes.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: "🎚️", title: "Synth Designer", desc: "Shape oscillators, filters, and envelopes to invent leads, pads, and stabs from raw waveforms." },
            { icon: "🥁", title: "Drum Forge", desc: "Engineer your own kicks, snares, and hats — tune the pitch, snap, and decay until it's perfect." },
            { icon: "🎸", title: "Bassline Lab", desc: "Draw basslines note-by-note on a piano roll and glide between notes for that signature groove." },
            { icon: "🧱", title: "Layer Stacking", desc: "Overlay unlimited tracks, drag to arrange, and blend sounds with per-layer volume and pan." },
            { icon: "🌀", title: "FX Rack", desc: "Add reverb, delay, distortion, and sidechain to glue your mix together with one tap." },
            { icon: "⚡", title: "Instant Feedback", desc: "Hear every change in real time. No render waits — tweak and play, tweak and play." },
          ].map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl bg-zinc-900/60 border border-white/10 p-7 hover:border-fuchsia-500/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-600/30 to-violet-600/30 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Studio showcase */}
      <section id="studio" className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-fuchsia-600/20 to-cyan-500/20 blur-3xl rounded-3xl -z-10" />
            <img
              src="https://picsum.photos/seed/sonolab-studio/720/520"
              alt="SonoLab studio interface"
              className="rounded-2xl border border-white/10 shadow-2xl shadow-black/60 w-full object-cover"
            />
          </div>
          <div>
            <span className="text-fuchsia-400 font-semibold text-sm uppercase tracking-wider">The Studio</span>
            <h2 className="text-4xl font-black mt-3 mb-5">A canvas built for creativity, not confusion.</h2>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              Everything lives on one screen. Tap a cell to place a sound, drag to draw a melody,
              and stack layers like building blocks. Powerful under the hood, effortless on the surface.
            </p>
            <ul className="space-y-4">
              {[
                "Drag-and-drop layer arrangement",
                "Color-coded tracks you can read at a glance",
                "Undo anything — experiment without fear",
                "One-tap export to share your beat anywhere",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-fuchsia-600/20 text-fuchsia-400 flex items-center justify-center text-sm flex-shrink-0">✓</span>
                  <span className="text-zinc-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">From silence to single in 3 steps</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: "01", title: "Design a sound", desc: "Tweak a synth or shape a drum hit. Start from raw waveforms and make it your own." },
            { step: "02", title: "Lay it down", desc: "Sequence it on the grid or draw it on the piano roll. Build patterns one tap at a time." },
            { step: "03", title: "Stack & mix", desc: "Overlay layers, balance the mix, drop in FX, and export your finished track." },
          ].map((s) => (
            <div key={s.step} className="relative rounded-2xl bg-zinc-900/60 border border-white/10 p-8">
              <span className="text-6xl font-black bg-gradient-to-br from-fuchsia-500 to-violet-600 bg-clip-text text-transparent">{s.step}</span>
              <h3 className="text-xl font-bold mt-4 mb-2">{s.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Start free. Go pro when you're ready.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { name: "Starter", price: "$0", tag: "Forever free", features: ["3 projects", "Core synth & drum tools", "8-track layering", "MP3 export"], highlight: false },
            { name: "Creator", price: "$12", tag: "Most popular", features: ["Unlimited projects", "Full FX rack", "Unlimited layers", "WAV + stems export", "Cloud sync"], highlight: true },
            { name: "Studio", price: "$29", tag: "For pros", features: ["Everything in Creator", "Collaboration", "MIDI export", "Priority support"], highlight: false },
          ].map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl p-8 border transition-all duration-300 ${
                p.highlight
                  ? "bg-gradient-to-b from-fuchsia-900/40 to-violet-900/20 border-fuchsia-500/50 scale-105 shadow-2xl shadow-fuchsia-900/30"
                  : "bg-zinc-900/60 border-white/10"
              }`}
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-fuchsia-300">{p.tag}</span>
              <h3 className="text-2xl font-bold mt-2">{p.name}</h3>
              <div className="my-5">
                <span className="text-5xl font-black">{p.price}</span>
                <span className="text-zinc-400 text-sm">/mo</span>
              </div>
              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                    <span className="text-fuchsia-400">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`block text-center py-3 rounded-full font-semibold transition-all duration-200 hover:scale-105 ${
                  p.highlight
                    ? "bg-gradient-to-r from-fuchsia-600 to-violet-600 shadow-lg shadow-fuchsia-900/40"
                    : "bg-white/5 border border-white/15 hover:bg-white/10"
                }`}
              >
                Choose {p.name}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="relative rounded-3xl bg-gradient-to-r from-fuchsia-700/40 to-violet-700/40 border border-white/10 p-14 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl" />
          <h2 className="text-4xl md:text-5xl font-black mb-4">Your next beat is one tap away.</h2>
          <p className="text-zinc-300 mb-8 max-w-xl mx-auto">Join thousands of creators making sounds that have never existed before.</p>
          <a href="#" className="inline-block px-10 py-4 rounded-full bg-white text-zinc-900 font-bold hover:scale-105 transition-all duration-200 shadow-xl">
            Open the Studio — it's free
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src="/logo.png" alt="SonoLab" className="h-7 w-7" />
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-fuchsia-500 to-violet-500 bg-clip-text text-transparent">SonoLab</span>
            </div>
            <p className="text-zinc-500 text-sm">Make your own sound, your own way.</p>
          </div>
          {[
            { title: "Product", links: ["Features", "Studio", "Pricing", "Changelog"] },
            { title: "Resources", links: ["Tutorials", "Sound design guide", "Community", "Support"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}><a href="#" className="text-zinc-500 text-sm hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 py-6 text-center text-zinc-600 text-sm">
          © 2024 SonoLab. Built for sound makers.
        </div>
      </footer>
    </div>
  );
}
