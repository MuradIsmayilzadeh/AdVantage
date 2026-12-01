"use client";
import { useState, useEffect } from "react";
import PackageCard from "./packagecard";
import styles from "./page.module.css";
import samplePackages from "./lib/sample-packages";

const stats = [["120+", "Brands grown"], ["4.8M", "Monthly reach"], ["3.2x", "Avg. engagement lift"]];

const steps = [
  ["01", "Discovery call", "We learn your goals, audience and competitors, and audit your current Instagram."],
  ["02", "Strategy & calendar", "You get a content plan, visual direction and a monthly posting calendar to approve."],
  ["03", "Create & publish", "Our team designs posts, edits reels, writes captions and publishes on schedule."],
  ["04", "Measure & improve", "Clear reports every month. We keep what works and change what doesn't."],
];

// Sample quotes for the demo site: replace with real client testimonials before using it for a real business.
const testimonials = [
  { name: "Leyla H.", role: "Owner, boutique café", text: "Our Instagram finally looks like our café. Weekend reservations from Instagram doubled in three months." },
  { name: "Tural M.", role: "Founder, fitness studio", text: "The reels they edit get more views than anything we made ourselves, and I don't spend evenings on content anymore." },
  { name: "Nigar A.", role: "Marketing lead, retail brand", text: "Reporting is clear and honest. We know exactly which posts bring customers and what we pay for." },
];

const faq = [
  ["How long until I see results?", "Most accounts see better engagement in the first month. Steady follower and sales growth usually takes two to three months of consistent posting."],
  ["Do I need to sign a long contract?", "No. Packages are monthly and you can change or cancel before the next month starts."],
  ["Who creates the content?", "Our designers and editors create it. If you have product photos or videos we use them; otherwise we plan a shoot with you."],
  ["Can I approve posts before they go live?", "Yes. You approve the monthly calendar and can request changes to any post before it is published."],
  ["Is ad spend included in the price?", "No. Package prices cover our work. Ad budgets for paid campaigns are agreed separately and paid directly to the platform."],
];

export default function Home() {
  const [packages, setPackages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [form, setForm] = useState({ budget: "", phone: "", instagram: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    // Static builds (GitHub Pages) have no API: show the built-in packages.
    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "1") {
      setPackages(samplePackages);
      setIsLoading(false);
      return;
    }
    fetch("/api/packages?id=-1")
      .then((r) => (r.ok ? r.json() : { packages: [] }))
      .then((d) => setPackages(d.packages || []))
      .catch(() => setPackages([]))
      .finally(() => setIsLoading(false));
  }, []);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <main>
      <section className={styles.hero}>
        <div className="container">
          <span className="eyebrow">Social media marketing</span>
          <h1 className="h1">Turn followers into <span className="gradient-text">customers</span>.</h1>
          <p className="lead">AdVantage plans, designs and runs your Instagram so you can focus on your business. Pick a package or build your own.</p>
          <div className={styles.heroCta}>
            <a href="#packages" className="btn btn-primary">See packages</a>
            <a href="#custom" className="btn btn-ghost">Build a custom plan</a>
          </div>
          <div className={styles.stats}>
            {stats.map(([n, l]) => (<div key={l}><strong>{n}</strong><span>{l}</span></div>))}
          </div>
        </div>
      </section>

      <section id="packages" className="section">
        <div className="container">
          <span className="eyebrow">Pricing</span>
          <h2 className="h2">Packages for every stage</h2>
          {isLoading ? (
            <div className={styles.grid}>{[0, 1, 2].map((i) => <div key={i} className={`card ${styles.skeleton}`} />)}</div>
          ) : packages.length ? (
            <div className={styles.grid}>
              {packages.map((pkg, i) => <PackageCard key={pkg.id} packageData={pkg} featured={i === 1} />)}
            </div>
          ) : (
            <p className="lead">No packages are available right now.</p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">How it works</span>
          <h2 className="h2">From first call to steady growth</h2>
          <div className={styles.process}>
            {steps.map(([n, title, text]) => (
              <div key={n} className={`card ${styles.step}`}>
                <span className={styles.stepNum}>{n}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Clients</span>
          <h2 className="h2">What our clients say</h2>
          <div className={styles.quotes}>
            {testimonials.map((t) => (
              <figure key={t.name} className={`card ${styles.quote}`}>
                <blockquote>“{t.text}”</blockquote>
                <figcaption>
                  <span className={styles.avatar}>{t.name.charAt(0)}</span>
                  <span><strong>{t.name}</strong><small>{t.role}</small></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className={`container ${styles.faqWrap}`}>
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="h2">Questions, answered</h2>
            <p className="lead">Can&apos;t find what you need? Send us a message and we&apos;ll reply within a day.</p>
          </div>
          <div className={styles.faq}>
            {faq.map(([q, a]) => (
              <details key={q} className={`card ${styles.faqItem}`}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="custom" className="section">
        <div className={`container card ${styles.custom}`}>
          <div>
            <span className="eyebrow">Custom</span>
            <h2 className="h2">Need something different?</h2>
            <p className="lead">Tell us your budget and your Instagram handle. We will call you within one business day with a tailored plan.</p>
          </div>
          {sent ? (
            <div className={styles.thanks}><h3>Thanks!</h3><p>We received your request and will be in touch soon.</p></div>
          ) : (
            <form onSubmit={submit} className={styles.form}>
              <input className="input" type="number" min="0" placeholder="Monthly budget ($)" value={form.budget} onChange={update("budget")} required />
              <input className="input" type="tel" placeholder="Phone number" value={form.phone} onChange={update("phone")} required />
              <input className="input" type="text" placeholder="Instagram profile (@handle)" value={form.instagram} onChange={update("instagram")} required />
              <button className="btn btn-primary" type="submit">Request a plan</button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
