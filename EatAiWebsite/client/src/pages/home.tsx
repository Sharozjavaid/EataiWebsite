import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Dumbbell, MessageCircle, Utensils, X } from "lucide-react";
import "./eden.css";

const appStore = "https://apps.apple.com/us/app/eat-ai/id6742867233";
const screens = [
  { src: "/IMG_2968.PNG", label: "Your food log", detail: "Keep your meals together in one place." },
  { src: "/IMG_2969.PNG", label: "Your daily dashboard", detail: "See how your day is adding up." },
  { src: "/IMG_2970.PNG", label: "Your nutrition coach", detail: "Ask a question while your meal is on your mind." },
];

export default function Home() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState("");

  function openInvite() {
    setError("");
    dialog.current?.showModal();
  }

  function startInvite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = String(new FormData(event.currentTarget).get("code") || "").trim().toUpperCase();
    if (!/^[A-Z]{2,10}-[A-Z2-9]{3}$/.test(code)) {
      setError("Enter the code from your invite, including the dash.");
      return;
    }
    window.location.assign("https://coach.geteatai.com/r/" + encodeURIComponent(code));
  }

  const textButton = <button className="eden-button" onClick={openInvite}><MessageCircle size={19} /> Text Eden <ArrowRight size={17} /></button>;

  return (
    <div className="eden">
      <header className="eden-header eden-wrap">
        <a className="eden-brand" href="/" aria-label="Eat.ai home"><img src="/eatailogopr.svg" alt="" />Eat.ai</a>
        <nav aria-label="Main navigation"><a href="#how">How it works</a><a className="eden-app-link" href={appStore}>Get the app <ArrowUpRight size={15} /></a></nav>
      </header>
      <main>
        <section className="eden-hero eden-wrap">
          <div className="eden-intro">
            <h1>Meet Eden,<br />your coach on <em>iMessage.</em></h1>
            <p>Tell Eden what you ate or what you want to train. Get a workout, log a meal, and pick up where you left off, all in the same conversation.</p>
            {textButton}
            <small>Have an invite? Start with a quick hello.</small>
          </div>
          <figure className="eden-chat-art" aria-label="Example conversation with Eden">
            <div className="eden-chat">
              <div className="eden-contact"><span>E</span><strong>Eden</strong><small>iMessage</small></div>
              <p className="eden-out">Got 20 minutes for legs today</p>
              <p className="eden-in">Let’s do squats, lunges, and calf raises. I’ll set up your sets.</p>
              <p className="eden-out">Just finished 🙌</p>
              <p className="eden-in">Nice work! You logged all 3 sets of squats. How did the last one feel?</p>
            </div>
          </figure>
        </section>
        <section id="how" className="eden-how">
          <div className="eden-wrap">
            <h2>How it works</h2>
            <div className="eden-steps">
              <article><MessageCircle /><h3>Say hello</h3><p>Enter your invite code, follow the prompts, then send “hey” in Messages to start.</p></article>
              <article><Utensils /><h3>Log a meal</h3><p>Text what you had for lunch while you still remember. Eden can help you keep track.</p></article>
              <article><Dumbbell /><h3>Plan a workout</h3><p>Tell Eden how much time you have and what you want to train. Check off your sets as you go.</p></article>
            </div>
          </div>
        </section>
        <section className="eden-screens eden-wrap">
          <h2>Inside the Eat.ai app</h2>
          <div className="eden-gallery">{screens.map(screen => <figure key={screen.src}>
            <div><img src={screen.src} alt={screen.label + " in the Eat.ai iPhone app"} loading="lazy" /></div>
            <figcaption><h3>{screen.label}</h3><p>{screen.detail}</p></figcaption>
          </figure>)}</div>
        </section>
        <section className="eden-end"><h2>Ready to meet Eden?</h2>{textButton}</section>
      </main>
      <footer className="eden-wrap"><strong>Eat.ai</strong><a href="/privacy">Privacy</a><a href="/terms">Terms</a></footer>
      <dialog ref={dialog} aria-labelledby="invite-title" className="eden-dialog">
        <button aria-label="Close invite" className="eden-close" onClick={() => dialog.current?.close()}><X /></button>
        <h2 id="invite-title">Text Eden</h2>
        <p>Enter the invite code your friend shared. Once your invite opens, follow the prompts and send Eden a quick “hey.”</p>
        <form onSubmit={startInvite}>
          <label htmlFor="eden-code">Invite code</label>
          <input id="eden-code" name="code" placeholder="e.g. SAM-7K2" autoCapitalize="characters" autoCorrect="off" spellCheck={false} required autoFocus aria-invalid={!!error} aria-describedby={error ? "eden-error" : undefined} onChange={() => setError("")} />
          {error && <p id="eden-error" role="alert">{error}</p>}
          <button className="eden-button">Open my invite <ArrowRight size={18} /></button>
        </form>
        <small>Need an invite? Ask a friend who texts Eden for their code.</small>
      </dialog>
    </div>
  );
}
