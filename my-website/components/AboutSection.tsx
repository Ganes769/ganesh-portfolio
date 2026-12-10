import TagList from "./TagList";
import { education, experience, profile, skillGroups } from "@/lib/data";

export default function AboutSection() {
  return (
    <>
      <section id="about" className="home-section border-t border-dark/15">
        <h2 className="section-title">About me</h2>
        <p className="mt-6 max-w-[46ch] text-xl leading-relaxed">
          I’m Ganesh, a software engineer based in London. I studied computer science in Butwal and London.
          My work spans recruitment software, mobile apps for field teams, and tools that let developers ask questions about their code.
        </p>
        <p className="mt-4 max-w-[55ch] text-muted">
          I care about accessible interfaces, readable code, and dependable APIs. I’m open to junior and graduate software engineering roles across the UK and have the right to work here.
        </p>
        <a className="portfolio-link mt-6 inline-block" href={profile.cv} download>Download my CV (PDF) ↓</a>

        <h2 id="resume" className="section-title mt-20">Experience</h2>
        {experience.map(job => (
          <details key={job.company} className="career-row group">
            <summary className="flex cursor-pointer list-none flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="grow">
                <strong className="block text-xl tracking-tight">{job.role}</strong>
                <span className="text-muted">{job.company} · {job.place}</span>
              </span>
              <span className="text-sm">{job.period}</span>
              <span aria-hidden="true" className="text-xl text-orange group-open:rotate-45">+</span>
            </summary>
            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-muted">{job.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
          </details>
        ))}
      </section>

      <section id="education" className="home-section border-t border-dark/15">
        <h2 className="section-title">Education</h2>
        {education.map(item => (
          <article key={item.degree} className="career-row grid gap-3 md:grid-cols-[1fr_1.2fr]">
            <div><h3 className="text-xl font-semibold">{item.degree}</h3><p>{item.university}</p><p className="text-sm text-muted">{item.period} · {item.place}</p></div>
            <div><p>{item.detail}</p>{item.dissertation && <p className="mt-2 text-muted">Dissertation: {item.dissertation}</p>}</div>
          </article>
        ))}
        <h3 className="mt-10 text-xl font-semibold">Certifications</h3>
        <ul className="mt-3 space-y-1"><li>AI Fluency Certification · Anthropic, 2026</li><li>AWS Academy Graduate · AWS, 2026</li></ul>
      </section>

      <section id="skills" className="home-section border-t border-dark/15">
        <h2 className="section-title">Skills &amp; tools</h2>
        {skillGroups.map(group => (
          <div key={group.title} className="career-row grid items-baseline gap-x-6 md:grid-cols-[1fr_2fr]">
            <h3 className="text-xl font-semibold">{group.title}</h3>
            <TagList items={group.skills} label={group.title} className="mt-3 md:mt-0" />
          </div>
        ))}
        <p className="mt-6"><strong>Languages</strong> · English (advanced), Hindi (intermediate)</p>
      </section>

      <section id="interests" className="home-section border-t border-dark/15">
        <h2 className="section-title">Outside engineering</h2>
        <p className="mt-6 max-w-[55ch] text-lg leading-relaxed">
          I photograph landscapes and nature, often while trekking. I aim to read a book each month, from software engineering to fiction.
          I also follow technical blogs and explore open-source projects on GitHub.
        </p>
        <a className="portfolio-link mt-5 inline-block" href={profile.photography}>My photography on Pexels ↗</a>
      </section>
    </>
  );
}
