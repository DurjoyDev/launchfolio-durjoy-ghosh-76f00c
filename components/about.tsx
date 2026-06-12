"use client";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "#6b7280" }}>About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8" style={{color:"var(--color-heading)"}}>A little about who I am.</h2>
          <div className="w-16 h-1 mb-8" style={{ background: "#6b7280" }} />
        </div>
        <div>
          <p className="text-lg leading-relaxed mb-6" style={{color:"var(--color-body)"}}>I am a passionate photographer dedicated to capturing authentic moments, genuine emotions, and meaningful stories through my lens. With a keen eye for detail and a creative approach to every project, I strive to create timeless images that preserve memories and reflect the unique personality of every subject. From portraits and lifestyle photography to events and creative shoots, my goal is to transform fleeting moments into lasting visual narratives. I believe that every photograph has a story to tell, and I am committed to delivering images that inspire, connect, and leave a lasting impression. Through a blend of artistic vision, technical expertise, and a deep appreciation for human connection, I aim to create photographs that are both beautiful and meaningful.</p>
          <div className="flex flex-col sm:flex-row gap-6 mt-8 p-6 rounded-2xl border" style={{ borderColor: "var(--color-border)", background: "var(--color-card-bg)" }}>
            <div><p className="text-sm font-bold" style={{color:"var(--color-heading)"}}>Location</p><p className="text-sm" style={{color:"var(--color-text-muted)"}}>Dhaka, Bangladesh</p></div>
            <div><p className="text-sm font-bold" style={{color:"var(--color-heading)"}}>Email</p><a href="mailto:tarinprosadghosh@gmail.com" className="text-sm" style={{color:"var(--color-text-muted)"}}>tarinprosadghosh@gmail.com</a></div>
          </div>
        </div>
      </div>
    </section>
  );
}