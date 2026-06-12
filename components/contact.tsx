"use client";

"use client";
export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-5 gap-12 items-start">
          <div className="md:col-span-2">
            <span className="text-sm font-bold tracking-widest uppercase mb-4 block" style={{ color: "#6b7280" }}>Contact</span>
            <h2 className="text-4xl font-bold mb-6" style={{color:"var(--color-heading)"}}>Get in Touch</h2>
            <p className="text-lg leading-relaxed mb-10" style={{color:"var(--color-body)"}}>Have a question or want to work together? Send me a message.</p>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4"><div className="w-12 h-12 rounded-full flex items-center justify-center border" style={{borderColor:"var(--color-border)", background:"var(--color-card-bg)", color:"#6b7280"}}>✉</div><div><p className="text-sm font-medium" style={{color:"var(--color-text-muted)"}}>Email</p><a href="mailto:tarinprosadghosh@gmail.com" className="font-bold hover:underline" style={{color:"var(--color-heading)"}}>tarinprosadghosh@gmail.com</a></div></div>
              <div className="flex items-center gap-4"><div className="w-12 h-12 rounded-full flex items-center justify-center border" style={{borderColor:"var(--color-border)", background:"var(--color-card-bg)", color:"#6b7280"}}>📍</div><div><p className="text-sm font-medium" style={{color:"var(--color-text-muted)"}}>Location</p><p className="font-bold" style={{color:"var(--color-heading)"}}>Dhaka, Bangladesh</p></div></div>
            </div>
          </div>
          <div className="md:col-span-3 p-8 md:p-10 rounded-3xl border shadow-lg" style={{borderColor:"var(--color-border)", background:"var(--color-card-bg)"}}>
            
    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Form submission is a mockup on generated sites.'); }}>
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2" style={{color:"var(--color-heading)"}}>Name</label>
          <input type="text" required className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all" style={{borderColor:"var(--color-border)", color:"var(--color-body)"}} placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2" style={{color:"var(--color-heading)"}}>Email</label>
          <input type="email" required className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all" style={{borderColor:"var(--color-border)", color:"var(--color-body)"}} placeholder="john@example.com" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2" style={{color:"var(--color-heading)"}}>Message</label>
        <textarea required rows={5} className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all resize-y" style={{borderColor:"var(--color-border)", color:"var(--color-body)"}} placeholder="Your message..."></textarea>
      </div>
      <button type="submit" className="w-full py-4 rounded-xl font-bold btn-primary transition-transform hover:scale-[1.02]">
        Send Message
      </button>
    </form>
  
          </div>
        </div>
      </div>
    </section>
  );
}