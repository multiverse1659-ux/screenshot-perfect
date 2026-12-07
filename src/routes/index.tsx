import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowDown, ArrowUpRight, ArrowUp, Menu, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import { Scramble } from "@/components/scramble";
import { LocalTime } from "@/components/local-time";
import { content, externalWebsite } from "@/content";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: `${content.studio} — ${content.tagline}` },
    { name: "description", content: content.description },
    { property: "og:title", content: `${content.studio} — Independent Creative Studio` },
    { property: "og:description", content: content.description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState("");
  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactStatus(content.form.pending);
  };
  const emailReady = !content.contact.email.startsWith("[");
  const phoneReady = !content.contact.phone.startsWith("[");
  const instagram = externalWebsite(content.contact.instagram);
  return <main className="studio" id="top">
    <header className="studio-nav">
      <div className="frame nav-frame">
        <Button asChild variant="link" className="wordmark"><a href="#top" aria-label={content.studio}>{content.wordmark}</a></Button>
        <nav aria-label={content.navigationLabel} className="nav-links">{content.navigation.map(item => <Button asChild variant="link" className="nav-link" key={item.id}><a href={`#${item.id}`}><Scramble text={item.label} /></a></Button>)}</nav>
        <LocalTime />
        <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <Dialog.Trigger asChild><Button variant="ghost" size="icon" className="mobile-toggle" aria-label={content.openNavigation}><Menu /></Button></Dialog.Trigger>
          <Dialog.Portal><Dialog.Overlay className="menu-overlay" /><Dialog.Content className="mobile-navigation" aria-describedby={undefined}>
            <div className="mobile-nav-top"><Dialog.Title className="wordmark">{content.wordmark}</Dialog.Title><Dialog.Close asChild><Button variant="ghost" size="icon" aria-label={content.closeNavigation}><X /></Button></Dialog.Close></div>
            <nav aria-label={content.navigationLabel}>{content.navigation.map(item => <Button asChild variant="link" key={item.id}><a href={`#${item.id}`} onClick={() => setMenuOpen(false)}><Scramble text={item.label.toUpperCase()} /><ArrowUpRight /></a></Button>)}</nav>
            <LocalTime />
          </Dialog.Content></Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>

    <section className="hero" aria-label={content.studio}>
      <img className="hero-image" src={content.hero.image} alt={content.hero.alt} fetchPriority="high" />
      <div className="frame hero-frame">
        <div className="hero-content"><h1>{content.titleLines.map(line => <span className="title-line" key={line}><Scramble text={line} decode /></span>)}</h1><p className="hero-tagline">{content.tagline}</p></div>
        <Button asChild variant="link" className="scroll-link"><a href="#about"><span>{content.scroll}</span><span className="scroll-line" /><ArrowDown /></a></Button>
      </div>
    </section>

    <div className="marquee" aria-label={content.marquee}><div className="marquee-track" aria-hidden="true">{Array.from({ length: 4 }, (_, index) => <span key={index}>{content.marquee}&nbsp;</span>)}</div><span className="marquee-edge edge-left" aria-hidden="true"><i /><i /><i /></span><span className="marquee-edge edge-right" aria-hidden="true"><i /><i /><i /></span></div>

    <section id="about" className="section about-section"><div className="frame grid-frame">
      <h2 className="about-statement"><Scramble text={content.about.statement.toUpperCase()} decode /></h2>
      <p className="about-copy">{content.about.paragraph}</p>
    </div></section>

    <section id="services" className="section"><div className="frame grid-frame">
      <h2 className="section-title"><Scramble text={content.servicesTitle} decode /></h2>
      <div className="services-list">{content.services.map(service => <div className="service-row" key={service.name}><h3><Scramble text={service.name.toUpperCase()} /></h3><p>{service.description}</p></div>)}</div>
    </div></section>

    <section id="work" className="section"><div className="frame grid-frame">
      <h2 className="section-title"><Scramble text={content.workTitle} decode /></h2>
      <div className="work-grid">{content.projects.map(project => <article className="project" key={project.title}>
        <Dialog.Root><Dialog.Trigger asChild><Button variant="ghost" className="project-trigger" aria-label={`${content.view} ${project.title}`}>
          <span className="project-image"><img src={project.image} alt={project.alt} loading="lazy" /><span className="project-view">{content.view}<ArrowUpRight /></span></span>
          <span className="project-caption"><span className="project-name">{project.title.toUpperCase()}</span><ArrowUpRight /></span>
          <span className="project-category">{project.category}</span>
        </Button></Dialog.Trigger>
        <Dialog.Portal><Dialog.Overlay className="viewer-overlay" /><Dialog.Content className="project-viewer" aria-describedby={undefined}>
          <div className="viewer-top"><Dialog.Title>{project.title.toUpperCase()}</Dialog.Title><Dialog.Close asChild><Button variant="ghost" size="icon" aria-label={content.closeProject}><X /></Button></Dialog.Close></div>
          <img src={project.image} alt={project.alt} /><p>{project.category}</p>
        </Dialog.Content></Dialog.Portal></Dialog.Root>
      </article>)}</div>
    </div></section>

    <section id="team" className="section"><div className="frame grid-frame">
      <h2 className="section-title"><Scramble text={content.teamTitle} decode /></h2>
      <div className="team-grid">{content.team.map((member, index) => {
        const portfolio = externalWebsite(member.portfolioUrl);
        return <article className="team-member" key={index}><div className="team-photo"><img src={member.image} alt={member.alt} loading="lazy" /></div><div className="team-heading"><h3><Scramble text={member.name} /></h3><span>{member.role}</span></div><p>{member.bio}</p>
          {portfolio ? <Button asChild variant="link" className="portfolio-link"><a href={portfolio} target="_blank" rel="noopener noreferrer">{content.portfolioLabel}<ArrowUpRight /></a></Button> : <span className="portfolio-link portfolio-pending" title={member.portfolioUrl} aria-disabled="true">{content.portfolioLabel}<ArrowUpRight /><span>{member.portfolioUrl}</span></span>}
        </article>;
      })}</div>
    </div></section>

    <section id="contact" className="section contact-section"><div className="frame grid-frame">
      <h2 className="contact-title"><Scramble text={content.contactTitle} decode /></h2>
      <div className="contact-links">
        {emailReady ? <a href={`mailto:${content.contact.email}`}>{content.contactLabels.email}<ArrowUpRight /></a> : <span aria-disabled="true">{content.contactLabels.email}<span className="contact-placeholder">{content.contact.email}</span></span>}
        {phoneReady ? <a href={`tel:${content.contact.phone}`}>{content.contactLabels.phone}<ArrowUpRight /></a> : <span aria-disabled="true">{content.contactLabels.phone}<span className="contact-placeholder">{content.contact.phone}</span></span>}
        {instagram ? <a href={instagram} target="_blank" rel="noopener noreferrer">{content.contactLabels.instagram}<ArrowUpRight /></a> : <span aria-disabled="true">{content.contactLabels.instagram}<span className="contact-placeholder">{content.contact.instagram}</span></span>}
      </div>
      <form className="contact-form" onSubmit={submitContact}>
        <label htmlFor="contact-name">{content.form.name}</label><input id="contact-name" name="name" required autoComplete="name" maxLength={120} />
        <label htmlFor="contact-email">{content.form.email}</label><input id="contact-email" name="email" type="email" required autoComplete="email" />
        <label htmlFor="contact-message">{content.form.message}</label><textarea id="contact-message" name="message" required rows={3} maxLength={5000} />
        <Button type="submit" variant="outline" className="send-button">{content.form.send}<ArrowUpRight /></Button>
        {contactStatus && <p className="contact-status" role="status">{contactStatus}</p>}
      </form>
    </div></section>

    <section className="final-frame" aria-label={content.final.credit}>
      <img className="final-image" src={content.final.image} alt={content.final.alt} loading="lazy" />
      <div className="frame final-content"><blockquote>{content.final.quote}<cite>{content.final.credit}</cite></blockquote>
        <footer className="studio-footer"><span>{content.final.copyright}</span><Button asChild variant="ghost" size="icon"><a href="#top" aria-label={content.backToTop}><ArrowUp /></a></Button></footer>
      </div>
    </section>
  </main>;
}
