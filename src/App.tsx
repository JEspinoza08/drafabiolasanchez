import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Menu, X, Sparkles, ShieldCheck, HeartHandshake, Stethoscope,
  GraduationCap, Scissors, ClipboardCheck, Phone, Instagram,
  MessageCircle, ArrowRight, Quote, Star, FileText, ChevronRight,
} from "lucide-react";
import heroImg from "@/assets/hero-doctor.jpg";
import logoImg from "@/assets/logo.png";

const WA_MSG = encodeURIComponent(
  "Hola Dra. Fabiola, quisiera agendar una evaluación para un procedimiento de cirugía plástica."
);
const WA_URL = `https://wa.me/51943684256?text=${WA_MSG}`;

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre" },
  { label: "Procedimientos", href: "#procedimientos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Seguridad", href: "#seguridad" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-beige/95 backdrop-blur-md shadow-[0_2px_30px_-12px_rgba(0,0,0,0.1)] border-b border-border/60"
          : "bg-beige/85 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 lg:px-10 h-20 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 group">
          <img src={logoImg} alt="FS" className="h-10 w-10 object-contain" />
          <div className="leading-tight">
            <p className="font-display text-lg text-ink tracking-wide">Dra. Fabiola Sánchez</p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-gold-deep">Cirugía Plástica</p>
          </div>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-foreground/80 hover:text-gold-deep transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold hover:after:w-full after:transition-all"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={WA_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-primary-foreground text-sm hover:bg-gold-deep transition-all hover:shadow-[var(--shadow-soft)]"
        >
          Agenda tu evaluación <ArrowRight className="w-4 h-4" />
        </a>

        <button onClick={() => setOpen(!open)} className="lg:hidden text-ink p-2">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-beige border-t border-border px-5 py-6 space-y-4">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-foreground/80 text-base">
              {l.label}
            </a>
          ))}
          <a href={WA_URL} target="_blank" rel="noreferrer" className="block text-center mt-4 px-5 py-3 rounded-full bg-ink text-primary-foreground">
            Agenda tu evaluación
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20">
      <img
        src={heroImg}
        alt="Dra. Fabiola Sánchez en clínica"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.72) 100%)" }}
      />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-10 py-20 grid lg:grid-cols-12 gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8 text-white"
        >
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold mb-6">
            <Sparkles className="w-4 h-4" /> Cirugía Plástica Especializada
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] mb-6 text-white">
            Realza tu belleza con <span className="italic text-gold">seguridad</span> y armonía
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-2xl mb-10 font-light">
            Procedimientos quirúrgicos personalizados, acompañamiento médico profesional y
            resultados naturales enfocados en tu bienestar.
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href={WA_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gold text-ink font-medium hover:bg-gold-deep transition-all hover:shadow-[var(--shadow-elegant)]"
            >
              Agendar evaluación <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#procedimientos"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/40 text-white hover:bg-white/10 transition-all"
            >
              Ver procedimientos
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            {["Cirugía corporal", "Cirugía mamaria", "Cirugía facial", "Atención personalizada"].map((b) => (
              <span key={b} className="px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-xs uppercase tracking-wider text-white/90">
                {b}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    { icon: Stethoscope, label: "Experiencia médica especializada" },
    { icon: HeartHandshake, label: "Atención personalizada" },
    { icon: ShieldCheck, label: "Protocolos de seguridad" },
    { icon: Sparkles, label: "Resultados naturales" },
  ];
  return (
    <section className="bg-nude/40 border-y border-border">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it, i) => (
          <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-full bg-white grid place-items-center text-gold-deep shadow-[var(--shadow-soft)]">
              <it.icon className="w-5 h-5" />
            </span>
            <span className="text-sm text-foreground/80">{it.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function About() {
  const pillars = [
    { icon: GraduationCap, t: "Formación médica", d: "Base sólida en medicina con enfoque en cirugía estética." },
    { icon: Scissors, t: "Especialización quirúrgica", d: "Procedimientos corporales, mamarios y faciales." },
    { icon: ShieldCheck, t: "Enfoque en seguridad", d: "Protocolos rigurosos en cada etapa del proceso." },
    { icon: ClipboardCheck, t: "Acompañamiento postoperatorio", d: "Seguimiento cercano hasta la recuperación final." },
  ];
  return (
    <section id="sobre" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-16 items-start">
        <motion.div {...fadeUp} className="lg:col-span-5 lg:sticky lg:top-28">
          <span className="text-xs uppercase tracking-[0.3em] text-gold-deep">Sobre la doctora</span>
          <h2 className="font-display text-4xl md:text-5xl mt-4 mb-6 text-ink">
            Conoce a la <em className="text-gold-deep not-italic font-medium">Dra. Fabiola Sánchez</em>
          </h2>
          <p className="text-foreground/75 leading-relaxed text-lg">
            Especialista en cirugía plástica enfocada en realzar la belleza de cada paciente
            con criterio médico, sensibilidad estética y un acompañamiento cercano en cada
            etapa del proceso.
          </p>
        </motion.div>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              className="bg-card p-7 rounded-2xl border border-border hover:border-gold/50 hover:shadow-[var(--shadow-soft)] transition-all"
            >
              <span className="w-12 h-12 rounded-xl bg-nude/60 grid place-items-center text-gold-deep mb-4">
                <p.icon className="w-5 h-5" />
              </span>
              <h3 className="text-xl text-ink mb-2">{p.t}</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">{p.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Procedures() {
  const groups = [
    {
      title: "Cirugía corporal",
      items: [
        { t: "Lipoescultura", d: "Modelado corporal con técnica precisa." },
        { t: "Abdominoplastia", d: "Restauración de la silueta abdominal." },
        { t: "Mommy Makeover", d: "Plan integral postembarazo." },
        { t: "Lipopapada", d: "Definición del contorno cervical." },
      ],
    },
    {
      title: "Cirugía mamaria",
      items: [
        { t: "Aumento mamario", d: "Volumen armónico y natural." },
        { t: "Mastopexia", d: "Elevación con resultados estéticos." },
        { t: "Reducción mamaria", d: "Proporción y bienestar funcional." },
      ],
    },
    {
      title: "Cirugía facial",
      items: [
        { t: "Rinoplastia", d: "Armonía facial y respiratoria." },
        { t: "Rejuvenecimiento facial", d: "Frescura natural del rostro." },
        { t: "Armonización estética", d: "Equilibrio de rasgos faciales." },
      ],
    },
  ];
  return (
    <section id="procedimientos" className="py-24 lg:py-32 bg-beige/60">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-gold-deep">Procedimientos</span>
          <h2 className="font-display text-4xl md:text-5xl mt-4 text-ink">
            Cirugías a medida de <em className="text-gold-deep not-italic font-medium">cada paciente</em>
          </h2>
        </motion.div>

        <div className="space-y-16">
          {groups.map((g, gi) => (
            <div key={gi}>
              <motion.h3 {...fadeUp} className="font-display text-2xl text-ink mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-gold" />
                {g.title}
              </motion.h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {g.items.map((it, i) => (
                  <motion.div
                    key={i}
                    {...fadeUp}
                    transition={{ ...fadeUp.transition, delay: i * 0.06 }}
                    className="group bg-card p-6 rounded-2xl border border-border hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)] hover:border-gold/40 transition-all"
                  >
                    <span className="w-11 h-11 rounded-full bg-gradient-to-br from-nude to-rose grid place-items-center text-ink mb-4">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <h4 className="text-lg text-ink mb-2 font-display">{it.t}</h4>
                    <p className="text-sm text-foreground/70 mb-5 leading-relaxed">{it.d}</p>
                    <a href={WA_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-gold-deep group-hover:gap-3 transition-all">
                      Consultar <ChevronRight className="w-4 h-4" />
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Safety() {
  const points = [
    "Evaluación médica personalizada",
    "Plan quirúrgico individual",
    "Orientación preoperatoria",
    "Seguimiento postoperatorio",
    "Comunicación clara con la paciente",
  ];
  return (
    <section id="seguridad" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div {...fadeUp} className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-nude via-beige to-rose/40 p-12 flex items-end">
          <div className="absolute inset-0 grid place-items-center opacity-20">
            <ShieldCheck className="w-64 h-64 text-gold-deep" />
          </div>
          <div className="relative">
            <p className="font-display italic text-3xl text-ink leading-tight">
              "Cada procedimiento se planifica con criterio médico y respeto por tu bienestar."
            </p>
          </div>
        </motion.div>
        <div>
          <motion.div {...fadeUp}>
            <span className="text-xs uppercase tracking-[0.3em] text-gold-deep">Seguridad y acompañamiento</span>
            <h2 className="font-display text-4xl md:text-5xl mt-4 mb-6 text-ink">
              Tu seguridad es parte esencial de <em className="text-gold-deep not-italic font-medium">cada procedimiento</em>
            </h2>
          </motion.div>
          <ul className="mt-8 space-y-4">
            {points.map((p, i) => (
              <motion.li
                key={i}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.07 }}
                className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border"
              >
                <span className="w-8 h-8 rounded-full bg-gold/20 grid place-items-center text-gold-deep flex-shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span className="text-foreground/85">{p}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const items = [
    { t: "Resultado corporal", d: "Modelado y armonía de silueta" },
    { t: "Resultado facial", d: "Naturalidad y frescura" },
    { t: "Resultado mamario", d: "Volumen y proporción" },
    { t: "Transformación personalizada", d: "Plan individual integral" },
  ];
  return (
    <section id="resultados" className="py-24 lg:py-32 bg-beige/60">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.3em] text-gold-deep">Resultados</span>
          <h2 className="font-display text-4xl md:text-5xl mt-4 text-ink">
            Galería de <em className="text-gold-deep not-italic font-medium">resultados</em>
          </h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <motion.div
              key={i}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.07 }}
              className="aspect-[3/4] rounded-2xl overflow-hidden relative group cursor-pointer"
              style={{
                background: i % 2 === 0
                  ? "linear-gradient(160deg, oklch(0.92 0.025 60), oklch(0.88 0.03 20))"
                  : "linear-gradient(160deg, oklch(0.95 0.018 80), oklch(0.82 0.05 75))",
              }}
            >
              <div className="absolute inset-0 grid place-items-center opacity-30 group-hover:scale-110 transition-transform duration-700">
                <Sparkles className="w-20 h-20 text-ink" />
              </div>
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="font-display text-xl text-ink">{it.t}</h3>
                <p className="text-sm text-ink/70">{it.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.p {...fadeUp} className="mt-10 text-center text-sm text-muted-foreground italic max-w-xl mx-auto">
          Las imágenes de resultados deben ser revisadas y autorizadas por la doctora antes de su publicación.
        </motion.p>
      </div>
    </section>
  );
}

function Testimonials() {
  const t = [
    { q: "Me sentí acompañada durante todo el proceso.", a: "Paciente" },
    { q: "La evaluación fue clara y profesional.", a: "Paciente" },
    { q: "El resultado fue natural y acorde a lo que buscaba.", a: "Paciente" },
  ];
  return (
    <section id="testimonios" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.3em] text-gold-deep">Testimonios</span>
          <h2 className="font-display text-4xl md:text-5xl mt-4 text-ink">
            Experiencias de <em className="text-gold-deep not-italic font-medium">pacientes</em>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {t.map((it, i) => (
            <motion.figure
              key={i}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              className="bg-card p-8 rounded-2xl border border-border hover:shadow-[var(--shadow-soft)] transition-all"
            >
              <Quote className="w-8 h-8 text-gold mb-4" />
              <blockquote className="font-display text-xl text-ink leading-snug italic">
                "{it.q}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-gold text-gold" />)}
                </div>
                <span>— {it.a}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Blog() {
  const posts = [
    "¿Qué debes saber antes de una lipoescultura?",
    "Recuperación después de una abdominoplastia",
    "Diferencias entre aumento mamario y mastopexia",
    "Cómo prepararte para una cirugía plástica segura",
  ];
  return (
    <section className="py-24 lg:py-32 bg-beige/60">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <motion.div {...fadeUp} className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-gold-deep">Blog</span>
            <h2 className="font-display text-4xl md:text-5xl mt-4 text-ink">
              Guías para <em className="text-gold-deep not-italic font-medium">pacientes</em>
            </h2>
          </div>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-5">
          {posts.map((p, i) => (
            <motion.a
              key={i}
              href="#"
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.06 }}
              className="group p-7 rounded-2xl bg-card border border-border flex items-start gap-5 hover:border-gold/50 hover:shadow-[var(--shadow-soft)] transition-all"
            >
              <span className="w-12 h-12 rounded-xl bg-nude/60 grid place-items-center text-gold-deep flex-shrink-0">
                <FileText className="w-5 h-5" />
              </span>
              <div className="flex-1">
                <h3 className="font-display text-xl text-ink mb-2 group-hover:text-gold-deep transition-colors">{p}</h3>
                <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  Leer artículo <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaFinal() {
  return (
    <section id="contacto" className="py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-5 lg:px-10">
        <motion.div
          {...fadeUp}
          className="rounded-3xl bg-gradient-to-br from-ink via-ink to-[#2a1f15] p-12 lg:p-20 text-center text-white relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-gold/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-rose/20 blur-3xl" />
          <div className="relative">
            <Sparkles className="w-8 h-8 text-gold mx-auto mb-6" />
            <h2 className="font-display text-4xl md:text-6xl mb-6">
              Agenda una <em className="text-gold not-italic">evaluación personalizada</em>
            </h2>
            <p className="text-white/75 text-lg max-w-xl mx-auto mb-10">
              Conversa con el equipo médico y recibe orientación sobre el procedimiento ideal para ti.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href={WA_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gold text-ink font-medium hover:bg-white transition-all"
              >
                <MessageCircle className="w-5 h-5" /> Escribir por WhatsApp
              </a>
              <a href="#" className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/30 text-white hover:bg-white/10 transition-all">
                Solicitar información
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-white/80 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img src={logoImg} alt="FS" className="h-10 w-10 object-contain" />
              <div className="leading-tight">
                <p className="font-display text-lg text-white">Dra. Fabiola Sánchez</p>
                <p className="text-[10px] uppercase tracking-[0.25em] text-gold">Cirugía Plástica</p>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Cirugía corporal, facial y mamaria con enfoque en seguridad, naturalidad y acompañamiento personalizado.
            </p>
          </div>
          <div>
            <h4 className="text-white text-sm uppercase tracking-[0.2em] mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}><a href={l.href} className="hover:text-gold transition-colors">{l.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm uppercase tracking-[0.2em] mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-gold" /> Lima, Perú</li>
              <li><a href={WA_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-gold transition-colors"><MessageCircle className="w-4 h-4 text-gold" /> WhatsApp</a></li>
              <li><a href="#" className="inline-flex items-center gap-2 hover:text-gold transition-colors"><Instagram className="w-4 h-4 text-gold" /> Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Dra. Fabiola Sánchez. Todos los derechos reservados.</p>
          <p className="max-w-md text-center md:text-right italic">
            La información presentada en esta web es orientativa y no reemplaza una evaluación médica profesional.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Procedures />
        <Safety />
        <Gallery />
        <Testimonials />
        <Blog />
        <CtaFinal />
      </main>
      <Footer />
      <a
        href={WA_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-[var(--shadow-elegant)] hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
