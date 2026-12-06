import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowDown, ArrowUpRight, ArrowUp, Menu, X, Plus } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import { Reveal, ScrollNarrative, Typewriter } from "@/components/scroll-narrative";
import cloud from "@/assets/trinity-cloud.webp.asset.json";
import chrome from "@/assets/chrome-study.webp.asset.json";
import film from "@/assets/silent-frame.webp.asset.json";
import portrait from "@/assets/oppenheimer-portrait.jpeg.asset.json";
import director from "@/assets/team-director.webp.asset.json";
import designer from "@/assets/team-designer.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "HEIMER STUDIOH — Animation. Editing. Design." },
    { name: "description", content: "Independent minds. Unforgettable frames. Explore animation, editing, motion graphics and brand design from HEIMER STUDIOH." },
    { property: "og:title", content: "HEIMER STUDIOH — Independent Creative Studio" },
    { property: "og:description", content: "Animation. Editing. Design. Ideas with impact. Frames that stay." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const services = [
  { title: "Animation", description: "Stories brought to life. Frame by frame, from the first sketch to the final scene." },
  { title: "Video Editing", description: "Finding the rhythm in the footage. Every cut, a deliberate decision." },
  { title: "Graphic / Brand Design", description: "Distinct identities. Built with clarity, crafted to leave an impression." },
  { title: "Motion Graphics", description: "Design in motion. Turning complex ideas into compelling visual language." },
  { title: "3D / VFX", description: "Beyond the possible. New dimensions, seamless effects, unexpected worlds." },
];
const projects = [
  { title: "The Shape of Silence", type: "3D EXPLORATION / MOTION DESIGN", image: chrome, alt: "A sculptural chrome ring hovering over black water", description: "A study in reflection, form and stillness. An experimental visual direction exploring the boundary between the organic and the engineered." },
  { title: "Between the Frames", type: "FILM CONCEPT / ART DIRECTION", image: film, alt: "A solitary silhouette in a monumental concrete tunnel", description: "Light, shadow and the space between. A cinematic concept exploring how a single frame can hold an entire story." },
];
function SectionLabel({ number, children }: { number: string; children: string }) { return <div className="section-label micro"><span>{number}</span><span>{children}</span></div>; }

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState("");
  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactStatus("Transmission pending. The studio’s contact address is being confirmed. Your message has not been sent; your details remain below.");
  };
  return <main className="studio" id="top">
    <div className="film-grain" aria-hidden="true" />
    <ScrollNarrative />
    <header className="studio-nav">
      <a href="#top" className="wordmark" aria-label="Heimer Studioh home">HEIMER<span className="text-muted-foreground">®</span></a>
      <Button variant="ghost" size="icon" className="mobile-menu" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="studio-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      <nav id="studio-navigation" aria-label="Main navigation" className={`nav-links ${menuOpen ? "open" : ""}`}>
        {["About", "Services", "Work", "Team", "Contact"].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className={item === "Contact" ? "nav-contact" : ""}>{item}{item === "Contact" && <ArrowUpRight className="inline-block ml-3 size-3" />}</a>)}
      </nav>
    </header>

    <section className="hero" aria-label="Heimer Studioh">
      <img className="hero-image" src={cloud.url} alt="A silver-white Trinity mushroom cloud rising against a black sky" fetchPriority="high" />
      <div className="hero-filing micro">INDEPENDENT CREATIVE STUDIO<br />EST. MMXXVI</div>
      <div className="hero-filing-right micro">FILE NO. 001<br />STATUS: UNCLASSIFIED</div>
      <div className="smoke-particles" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
      <Reveal className="hero-content">
        <div className="hero-eyebrow micro">The beginning of something consequential</div>
        <h1>HEIMER <span>STUDIOH</span></h1>
        <p className="hero-tagline">Animation. Editing. Design.</p>
      </Reveal>
      <div className="hero-bottom">
        <div className="micro">IDEAS WITH IMPACT.<br />FRAMES THAT STAY.</div>
        <a href="#about" aria-label="Scroll to about"><span className="micro">SCROLL TO EXPLORE</span><span className="scroll-stroke" /></a>
        <div className="coordinates micro">TRINITY / 1945<br />33°40′38″N 106°28′31″W</div>
      </div>
    </section>

    <section id="about" className="section manifesto">
      <SectionLabel number="01">THE MANIFESTO</SectionLabel>
      <Reveal><h2><Typewriter text="We believe a single idea can change everything." /><br /><span>We give it a form. A rhythm. A life.</span></h2>
        <p>We are HEIMER STUDIOH. An independent collective of animators, editors and designers, drawn together by a shared obsession: making work that doesn’t just fill a screen. It stays with you.</p>
        <div className="micro mt-8">NOT MORE NOISE. MORE MEANING.</div>
      </Reveal>
    </section>

    <section id="services" className="section">
      <SectionLabel number="02">OUR DISCIPLINES</SectionLabel>
      <Reveal><div className="section-heading"><h2>THE ELEMENTS<br />OF OUR CRAFT.</h2><p>Different disciplines. One deliberate vision.<br />From first thought to final frame.</p></div></Reveal>
      <div className="services-grid">
        {services.map((service, index) => <Reveal key={service.title} className="service"><div className="service-top"><span className="micro">0{index + 1}</span><Plus size={16} strokeWidth={1} /></div><h3>{service.title}</h3><p>{service.description}</p></Reveal>)}
        <div className="service service-last"><div className="micro mb-6">SOMETHING IN MIND?</div><a href="#contact">Let’s make it happen.<ArrowUpRight className="mt-6" size={24} strokeWidth={1} /></a></div>
      </div>
    </section>

    <section id="work" className="section">
      <SectionLabel number="03">SELECTED EXPERIMENTS</SectionLabel>
      <Reveal><div className="section-heading"><h2>EVERY FRAME.<br />A CHAIN REACTION.</h2><p>Studies in form, feeling and movement.<br />A glimpse into our creative world.</p></div></Reveal>
      <div className="work-grid">{projects.map((project,index) => <Reveal key={project.title}>
        <Dialog.Root><Dialog.Trigger asChild><Button variant="ghost" className="project-trigger" aria-label={`View ${project.title}`}>
          <div className="project-image"><img src={project.image.url} alt={project.alt} loading="lazy" /><div className="project-overlay">EXPLORE PROJECT <ArrowUpRight className="ml-auto" /></div></div>
          <div className="project-caption"><div><h3>{project.title}</h3><p className="micro">PROJECT 0{index+1} · {project.type}</p></div><ArrowUpRight size={20} strokeWidth={1} /></div>
        </Button></Dialog.Trigger>
        <Dialog.Portal><Dialog.Overlay className="project-dialog"><Dialog.Content className="project-dialog-inner" aria-describedby={`project-description-${index}`}>
          <Dialog.Close asChild><Button variant="ghost" size="icon" className="dialog-close" aria-label="Close project"><X /></Button></Dialog.Close>
          <img src={project.image.url} alt={project.alt} /><Dialog.Title asChild><h2>{project.title}</h2></Dialog.Title><div className="micro">CONCEPT STUDY / {project.type}</div><Dialog.Description id={`project-description-${index}`}>{project.description}</Dialog.Description>
        </Dialog.Content></Dialog.Overlay></Dialog.Portal></Dialog.Root>
      </Reveal>)}</div>
      <p className="work-note micro">CONCEPT STUDIES — ORIGINAL SHOWCASE PLACEHOLDERS</p>
    </section>

    <section id="team" className="section">
      <SectionLabel number="04">THE COLLECTIVE</SectionLabel>
      <Reveal><div className="section-heading"><h2>INDEPENDENT MINDS.<br />SHARED OBSESSION.</h2><p>Behind every frame, a human perspective.<br />Meet the minds behind the work.</p></div></Reveal>
      <div className="team-grid">
        {[{ image: director, name: "Team Member 01", role: "CREATIVE DIRECTOR / EDITOR", bio: "Finding the story beneath the surface. A dedication to film, pacing and the power of an unexpected cut." },{ image: designer, name: "Team Member 02", role: "MOTION DESIGNER / VISUAL ARTIST", bio: "A fascination with form and movement. Turning the abstract into something you can feel." }].map(member => <Reveal key={member.name} className="team-member"><div className="team-photo"><img src={member.image.url} alt={`Temporary portrait for ${member.name}`} loading="lazy" /></div><h3>{member.name}</h3><div className="role micro">{member.role}</div><p>{member.bio}</p><a href="#work">SELECTED STUDIO WORK <ArrowUpRight size={13} /></a></Reveal>)}
      </div>
      <p className="work-note micro">TEAM PORTRAITS & PROFILES — PLACEHOLDERS</p>
    </section>

    <section id="contact" className="section">
      <SectionLabel number="05">OPEN A CHANNEL</SectionLabel>
      <div className="contact-grid"><Reveal><h2>GREAT THINGS<br />START WITH A SPARK.</h2><p className="contact-intro">An idea, a collaboration, an impossible brief.<br />We’re listening.</p><dl className="contact-details"><div><dt>EMAIL</dt><dd>Studio email · coming soon</dd></div><div><dt>TELEPHONE</dt><dd>Contact number · coming soon</dd></div><div><dt>INSTAGRAM</dt><dd>Studio handle · coming soon</dd></div></dl></Reveal>
        <Reveal><form className="contact-form" onSubmit={submitContact}><div className="telegram-heading micro"><span>INCOMING TRANSMISSION</span><span>NO. 001</span></div><label htmlFor="contact-name">01 / YOUR NAME</label><input id="contact-name" name="name" required autoComplete="name" placeholder="Name" maxLength={120} /><label htmlFor="contact-email">02 / EMAIL ADDRESS</label><input id="contact-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" /><label htmlFor="contact-message">03 / THE MESSAGE</label><textarea id="contact-message" name="message" required placeholder="Tell us what you have in mind." rows={4} maxLength={5000} /><Button className="submit" type="submit" variant="outline">PREPARE TRANSMISSION <ArrowUpRight size={16} /></Button><p className="contact-status" role="status">{contactStatus || "Contact channel awaiting activation."}</p></form></Reveal>
      </div>
    </section>

    <section id="trinity" className="final" aria-label="The final frame">
      <img className="final-image" src={portrait.url} alt="J. Robert Oppenheimer wearing his signature porkpie hat" loading="lazy" />
      <div className="final-top micro"><span>THE FINAL FRAME</span><span>TRINITY / 1945</span></div>
      <div className="final-content"><Reveal><blockquote>“Now I am become Death,<br />the destroyer of worlds.”</blockquote><div className="final-credit micro">J. ROBERT OPPENHEIMER</div></Reveal>
        <footer className="footer"><a href="#top" className="wordmark">HEIMER STUDIOH</a><span className="copyright micro">© 2026 HEIMER STUDIOH. ALL RIGHTS RESERVED.</span><a href="#top" aria-label="Back to top"><ArrowUp size={20} strokeWidth={1} /></a></footer>
      </div>
    </section>
  </main>;
}
