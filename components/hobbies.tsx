"use client";

export default function Hobbies() {
  return (
    <section id="hobbies" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase mb-4 block" style={{ color: "#6b7280" }}>Beyond Work</span>
          <h2 className="text-4xl font-bold" style={{color:"var(--color-heading)"}}>Interests & Hobbies</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          
        <div key={0} className="p-8 rounded-3xl border text-center transition-transform hover:-translate-y-2 hover:shadow-xl" style={{ borderColor: "var(--color-border)", background: "var(--color-card-bg)" }}>
          <div className="text-5xl mb-6">✨</div>
          <h3 className="text-xl font-bold mb-3" style={{color:"var(--color-heading)"}}>Capturing Photo</h3>
          <p className="text-sm leading-relaxed" style={{color:"var(--color-text-muted)"}}>I love it very much</p>
        </div>

        <div key={1} className="p-8 rounded-3xl border text-center transition-transform hover:-translate-y-2 hover:shadow-xl" style={{ borderColor: "var(--color-border)", background: "var(--color-card-bg)" }}>
          <div className="text-5xl mb-6">✨</div>
          <h3 className="text-xl font-bold mb-3" style={{color:"var(--color-heading)"}}>Watching Nature</h3>
          <p className="text-sm leading-relaxed" style={{color:"var(--color-text-muted)"}}>Love for specially my photography passion</p>
        </div>

        <div key={2} className="p-8 rounded-3xl border text-center transition-transform hover:-translate-y-2 hover:shadow-xl" style={{ borderColor: "var(--color-border)", background: "var(--color-card-bg)" }}>
          <div className="text-5xl mb-6">✨</div>
          <h3 className="text-xl font-bold mb-3" style={{color:"var(--color-heading)"}}>Capturing Photo</h3>
          <p className="text-sm leading-relaxed" style={{color:"var(--color-text-muted)"}}>I love it very much</p>
        </div>
        </div>
      </div>
    </section>
  );
}