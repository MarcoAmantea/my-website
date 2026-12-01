import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Sun,
  Moon,
  Play,
  Pause,
  SkipForward,
  Volume2,
  VolumeX,
  Code2,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import {
  FaInstagram,
  FaWhatsapp,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";
import {
  SiReact,
  SiJavascript,
  SiNodedotjs,
  SiFirebase,
  SiPostgresql,
  SiTailwindcss,
} from "react-icons/si";
import { projects } from "./portfolio-data";
import ProjectGallery from "./ProjectGallery";
import Navbar from "./Navbar";
import flagIt from "./assets/flags/flag-it.svg";
import flagEn from "./assets/flags/flag-uk.svg";
import cvIt from "./assets/docs/CV-ita.pdf";
import cvEn from "./assets/docs/Cv.pdf";
const sources = import.meta.glob("./assets/music/*.mp3", {
  eager: true,
  query: "?url",
  import: "default",
});
const titles = [
  "Pieces",
  "Still Waiting",
  "Landmines",
  "How The End Begins",
  "A Walking Disaster",
  "Count Your Last Blessings",
  "With Me",
  "The Hell Song",
  "Never There",
  "Thanks For Nothing",
  "Best Of Me",
  "War",
];
function saved(k, f) {
  try {
    return localStorage.getItem(k) || f;
  } catch {
    return f;
  }
}
function shuffle(previous) {
  const a = Array.from({ length: 12 }, (_, i) => i);
  for (let i = 11; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  if (a[0] === previous) [a[0], a[1]] = [a[1], a[0]];
  return a;
}
const socials = [
  ["Instagram", FaInstagram, "https://www.instagram.com/marcoamantea.dev/"],
  ["WhatsApp", FaWhatsapp, "https://wa.me/393407066819"],
  ["Facebook", FaFacebookF, "https://www.facebook.com/marcoamanteadeveloper/"],
  ["LinkedIn", FaLinkedinIn, "https://www.linkedin.com/in/marco-amantea/"],
];
const techs = [
  [
    "React",
    SiReact,
    "Interfacce che prendono vita.",
    "Interfaces that come alive.",
  ],
  [
    "JavaScript",
    SiJavascript,
    "Il motore di ogni interazione.",
    "The engine behind every interaction.",
  ],
  [
    "Node.js",
    SiNodedotjs,
    "La logica dietro l’esperienza.",
    "The logic behind the experience.",
  ],
  [
    "Firebase",
    SiFirebase,
    "Dati e servizi connessi.",
    "Connected data and services.",
  ],
  [
    "PostgreSQL",
    SiPostgresql,
    "Una struttura solida per i dati.",
    "A solid foundation for data.",
  ],
  [
    "Tailwind CSS",
    SiTailwindcss,
    "Design preciso, su ogni schermo.",
    "Precise design, on every screen.",
  ],
];
export default function App() {
  const [lang, setLang] = useState(() => saved("ma-lang", "it"));
  const it = lang === "it";
  const t = (a, b) => (it ? a : b);
  const [theme, setTheme] = useState(() => saved("ma-theme", "dark")),
    [entered, setEntered] = useState(false),
    [filter, setFilter] = useState("all"),
    [tech, setTech] = useState(0),
    [motion, setMotion] = useState(
      () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const audio = useRef(null),
    queue = useRef([]),
    pos = useRef(0),
    home = useRef(null);
  const [track, setTrack] = useState(null),
    [playing, setPlaying] = useState(false),
    [muted, setMuted] = useState(false),
    [failed, setFailed] = useState(false),
    [volume, setVolume] = useState(0.35);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = lang;
    document.documentElement.dataset.motion = motion ? "on" : "off";
    try {
      localStorage.setItem("ma-theme", theme);
      localStorage.setItem("ma-lang", lang);
    } catch {}
  }, [theme, lang, motion]);
  function playTrack(n) {
    setTrack(n);
    setFailed(false);
    audio.current.src = sources[`./assets/music/track-${n + 1}.mp3`];
    audio.current.volume = volume;
    audio.current.play().catch(() => {
      setPlaying(false);
      setFailed(true);
    });
  }
  function enter() {
    queue.current = shuffle(Number(saved("ma-last", "-1")));
    pos.current = 0;
    try {
      localStorage.setItem("ma-last", queue.current[0]);
    } catch {}
    playTrack(queue.current[0]);
    setEntered(true);
    setTimeout(() => home.current?.focus(), 50);
  }
  function next() {
    pos.current++;
    if (pos.current >= queue.current.length) {
      queue.current = shuffle(track);
      pos.current = 0;
    }
    playTrack(queue.current[pos.current]);
  }
  function tilt(e) {
    if (!motion || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--rx",
      `${(e.clientY - r.top - r.height / 2) / -35}deg`,
    );
    e.currentTarget.style.setProperty(
      "--ry",
      `${(e.clientX - r.left - r.width / 2) / 35}deg`,
    );
  }
  function reset(e) {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  }
  const controls = (
    <div className="controls">
      <button
        className="language"
        onClick={() => setLang(it ? "en" : "it")}
        aria-label={t("Switch to English", "Passa all’italiano")}
      >
        <img src={it ? flagIt : flagEn} alt="" />
        {lang.toUpperCase()}
      </button>
      <button
        className="icon-btn"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        aria-label={t("Cambia tema", "Switch theme")}
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </div>
  );
  return (
    <>
      <audio
        ref={audio}
        onEnded={next}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setFailed(true);
          setPlaying(false);
        }}
        preload="none"
      />
      {!entered ? (
        <section className="welcome">
          <div className="welcome-top">
            <span>
              MARCO AMANTEA <b>/</b> DIGITAL PORTFOLIO
            </span>
            {controls}
          </div>
          <div className="welcome-grid" aria-hidden="true" />
          <div className="welcome-orbit orbit-one" />
          <div className="welcome-orbit orbit-two" />
          <div className="welcome-center">
            <p className="eyebrow">
              <span className="dot" />
              {t(
                "IL PROSSIMO CLICK È UN NUOVO INIZIO",
                "YOUR NEXT CLICK IS A NEW BEGINNING",
              )}
            </p>
            <div
              className="welcome-logo"
              onPointerMove={tilt}
              onPointerLeave={reset}
            >
              <img
                src="/logo-sfondo.png"
                alt="MA — Marco Amantea"
                fetchPriority="high"
              />
            </div>
            <h1>
              {t("Le idee meritano", "Ideas deserve")}
              <br />
              <span>{t("un’altra dimensione.", "another dimension.")}</span>
            </h1>
            <button className="enter-button" onClick={enter}>
              {t("Entra nel mio mondo", "Enter my world")}
              <ArrowRight size={21} />
            </button>
            <p className="sound-note">
              <Volume2 size={13} />
              {t(
                "Sound on. La mia playlist ti accompagna.",
                "Sound on. My playlist comes with you.",
              )}
            </p>
          </div>
          <div className="welcome-bottom">
            <span>DESIGN × CODE × PERSONALITY</span>
            <button onClick={() => setMotion(!motion)}>
              {t("Movimento", "Motion")} {motion ? "ON" : "OFF"}
            </button>
            <span>
              MADE IN ITALY <span className="italy">●</span>
            </span>
          </div>
        </section>
      ) : (
        <div className="site">
          <Navbar it={it} controls={controls} />
          <main id="home" ref={home} tabIndex={-1}>
            <section className="hero shell">
              <div className="hero-copy">
                <p className="eyebrow">
                  <span className="dot" />
                  FULL STACK DEVELOPER · ITALY
                </p>
                <h1>
                  {t("Dall’idea", "From idea")}
                  <br />
                  {t("al", "to")} <span className="electric">wow.</span>
                  <span className="cursor">_</span>
                </h1>
                <p className="hero-intro">
                  {t(
                    "Sono Marco. Scrivo codice, creo esperienze.",
                    "I’m Marco. I write code, create experiences.",
                  )}
                  <br />
                  {t(
                    "Web, app e un’identità che lascia il segno.",
                    "Web, apps and an identity that stands out.",
                  )}
                </p>
                <a className="primary" href="#projects">
                  {t("Esplora i progetti", "Explore my work")}
                  <ArrowDown size={19} />
                </a>
                <div className="hero-meta">
                  <span>01 / CREATIVE DEVELOPMENT</span>
                  <span>SCROLL TO EXPLORE ↓</span>
                </div>
              </div>
              <div
                className="hero-art"
                onPointerMove={tilt}
                onPointerLeave={reset}
              >
                <div className="art-grid" />
                <div className="ring ring-a" />
                <div className="ring ring-b" />
                <div className="ring ring-c" />
                <span className="coordinate top-left">
                  &lt;creative.engine /&gt;
                </span>
                <span className="coordinate top-right">● LIVE</span>
                <img src="/logo-sfondo.png" alt="Il monogramma MA" />
                <span className="float-label label-a">
                  <Code2 size={15} /> CLEAN CODE
                </span>
                <span className="float-label label-b">✦ HUMAN TOUCH</span>
                <div className="art-bottom">
                  <span>IDEA → DESIGN → BUILD</span>
                  <span>MA®</span>
                </div>
              </div>
            </section>
            <div className="ticker" aria-hidden="true">
              <div>
                {Array.from({ length: 4 }, (_, i) => (
                  <span key={i}>
                    CREATIVE DEVELOPMENT <b>✳</b> WEB EXPERIENCES <b>✳</b>{" "}
                    MOBILE APPS <b>✳</b>{" "}
                  </span>
                ))}
              </div>
            </div>
            <section className="projects shell" id="projects">
              <div className="section-top">
                <p className="eyebrow">
                  01 / {t("LAVORI SELEZIONATI", "SELECTED WORK")}
                </p>
                <span>2026 · PORTFOLIO</span>
              </div>
              <div className="section-heading">
                <h2>
                  {t("Meno parole.", "Less talk.")}
                  <br />
                  <span>{t("Più progetti.", "More work.")}</span>
                </h2>
                <div
                  className="filters"
                  aria-label={t("Filtra progetti", "Filter projects")}
                >
                  {[
                    ["all", t("Tutti", "All")],
                    ["website", "Web"],
                    ["mobile", "App"],
                    ["webapp", "Web app"],
                  ].map(([v, label]) => (
                    <button
                      key={v}
                      aria-pressed={filter === v}
                      onClick={() => setFilter(v)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <ProjectGallery projects={projects.filter(p => filter === "all" || p.category === filter)} lang={lang} />
            </section>
            <section className="stack shell" id="stack">
              <div className="section-top">
                <p className="eyebrow">02 / UNDER THE HOOD</p>
                <Code2 size={20} />
              </div>
              <div className="stack-layout">
                <div>
                  <h2>
                    {t("Pensiero creativo.", "Creative thinking.")}
                    <br />
                    <span>{t("Codice concreto.", "Real code.")}</span>
                  </h2>
                  <p className="muted">
                    {t(
                      "Il mio toolkit, al servizio della tua idea.",
                      "My toolkit, in service of your idea.",
                    )}
                  </p>
                  <div className="tech-detail" aria-live="polite">
                    <span>0{tech + 1} /</span>
                    <div>
                      <h3>{techs[tech][0]}</h3>
                      <p>{techs[tech][it ? 2 : 3]}</p>
                    </div>
                  </div>
                </div>
                <div className="tech-grid">
                  {techs.map(([name, Icon], i) => (
                    <button
                      key={name}
                      onClick={() => setTech(i)}
                      aria-pressed={tech === i}
                    >
                      <Icon />
                      <span>{name}</span>
                      <span className="tech-plus">
                        {tech === i ? "−" : "+"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>
            <section className="about shell" id="about">
              <div className="portrait">
                <img src="/marco.jpg" alt="Marco Amantea" loading="lazy" />
                <span>NOCERA INFERIORE, ITALIA ↗</span>
              </div>
              <div>
                <p className="eyebrow">
                  03 / {t("OLTRE LO SCHERMO", "BEYOND THE SCREEN")}
                </p>
                <h2>
                  {t("Il codice è mio.", "My code.")}
                  <br />
                  <span>{t("La visione è tua.", "Your vision.")}</span>
                </h2>
                <p>
                  {t(
                    "Sono Marco Amantea, sviluppatore full stack. Unisco design e tecnologia per dare forma a siti e app con carattere. Dalla prima idea all’ultimo dettaglio.",
                    "I’m Marco Amantea, a full stack developer. I bring design and technology together to build websites and apps with character. From the first idea to the final detail.",
                  )}
                </p>
                <a className="text-link" href={it ? cvIt : cvEn} download>
                  {t("Scarica il mio CV", "Download my CV")}
                  <ArrowDown size={18} />
                </a>
              </div>
            </section>
            <section className="contact shell" id="contact">
              <p className="eyebrow">
                <span className="dot" />
                04 / {t("IL PROSSIMO PROGETTO", "THE NEXT PROJECT")}
              </p>
              <h2>
                {t("Facciamo", "Let’s make")}
                <br />
                <span>
                  {t("qualcosa di", "something")} <em>wow.</em>
                </span>
              </h2>
              <div className="social-grid">
                {socials.map(([name, Icon, url]) => (
                  <a
                    href={url}
                    key={name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon />
                    <span>{name}</span>
                    <ArrowUpRight size={19} />
                  </a>
                ))}
              </div>
            </section>
          </main>
          <footer className="shell">
            <span>© {new Date().getFullYear()} MARCO AMANTEA</span>
            <button onClick={() => setMotion(!motion)}>
              {motion ? <Pause size={13} /> : <Play size={13} />}{" "}
              {t("Animazioni", "Animations")} {motion ? "ON" : "OFF"}
            </button>
            <button
              onClick={() => {
                audio.current.pause();
                setEntered(false);
                window.scrollTo(0, 0);
              }}
            >
              <RotateCcw size={13} />
              {t("Torna all’ingresso", "Back to welcome")}
            </button>
          </footer>
          <aside
            className="player"
            aria-label={t("Lettore musicale", "Music player")}
          >
            <div
              className={`equalizer ${playing ? "playing" : ""}`}
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="track-info">
              <span>
                {failed
                  ? t("Premi play per riprovare", "Press play to retry")
                  : "SUM 41 · SHUFFLE"}
              </span>
              <strong>{track !== null ? titles[track] : "Playlist"}</strong>
            </div>
            <button
              aria-label={
                playing ? t("Pausa", "Pause") : t("Riproduci", "Play")
              }
              onClick={() =>
                playing
                  ? audio.current.pause()
                  : audio.current
                      .play()
                      .then(() => setFailed(false))
                      .catch(() => setFailed(true))
              }
            >
              {playing ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <button
              onClick={next}
              aria-label={t("Brano successivo", "Next track")}
            >
              <SkipForward size={17} />
            </button>
            <span className="player-divider" />
            <button
              onClick={() => {
                audio.current.muted = !muted;
                setMuted(!muted);
              }}
              aria-label={
                muted
                  ? t("Attiva audio", "Unmute")
                  : t("Disattiva audio", "Mute")
              }
            >
              {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              aria-label="Volume"
              onChange={(e) => {
                setVolume(+e.target.value);
                audio.current.volume = +e.target.value;
              }}
            />
          </aside>
        </div>
      )}
    </>
  );
}
