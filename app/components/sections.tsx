import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { COMMANDS, type Command, type SECTION_COMMANDS } from "./commands";

export function Block({ command, children }: { command: string; children: ReactNode }) {
  return (
    <section data-block className="scroll-mt-20">
      <h2 className="mb-3 break-all text-sm">
        <span aria-hidden="true" className="text-primary">
          warto@portfolio:~${" "}
        </span>
        <span data-cmd>{command}</span>
      </h2>
      <div data-output>{children}</div>
    </section>
  );
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      className="break-all text-primary underline underline-offset-4 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-ring"
    >
      {children}
    </a>
  );
}

function Whoami() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{profile.name}</h1>
      <p className="mt-2 text-primary">{profile.role}</p>
      <p className="text-muted-foreground">
        {profile.company} · {profile.location}
      </p>
      <div className="mt-5 max-w-[68ch] space-y-3 text-sm leading-7">
        {profile.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </>
  );
}

function Experience() {
  return (
    <ol className="space-y-6">
      {profile.experience.map((job) => (
        <li key={job.role}>
          <p className="text-sm text-warning">{job.period}</p>
          <h3 className="font-semibold">{job.role}</h3>
          <p className="text-sm text-muted-foreground">{profile.company}</p>
          <ul lang="id" className="mt-2 max-w-[68ch] list-['-_'] space-y-1 pl-5 text-sm leading-7">
            {job.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function Projects() {
  const detailed = profile.projects.filter((p) => p.description || p.stack || p.url);
  // Proyek tanpa detail dikelompokkan per konteks supaya konteks yang sama tidak diulang.
  const groups = new Map<string, string[]>();
  for (const project of profile.projects) {
    if (detailed.includes(project)) continue;
    groups.set(project.context, [...(groups.get(project.context) ?? []), project.name]);
  }

  return (
    <div className="divide-y divide-border border-y border-border text-sm">
      {detailed.map((project) => (
        <div key={project.name} className="py-4">
          <h3 className="font-semibold">
            {project.url ? <TextLink href={project.url}>{project.name}</TextLink> : project.name}
          </h3>
          <div className="mt-1 text-muted-foreground">
            <p>{project.context}</p>
            {project.description && <p lang="id">{project.description}</p>}
            {project.stack && <p>{project.stack.join(" · ")}</p>}
          </div>
        </div>
      ))}
      {[...groups].map(([context, names]) => (
        <div key={context} className="py-4">
          <p className="text-muted-foreground">{context}</p>
          <ul lang="id" className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 font-semibold sm:grid-cols-3">
            {names.map((name) => (
              <li key={name}>{name}/</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Skills() {
  const groups = Object.entries(profile.skills);
  return (
    <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[8rem_1fr]">
      {groups.map(([group, items]) => (
        <div key={group} className="contents">
          <dt className="text-muted-foreground">{group}/</dt>
          <dd className="mb-2 sm:mb-0">{items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}

function Education() {
  return (
    <ul className="space-y-4">
      {profile.education.map((item) => (
        <li key={item.school}>
          <p className="text-sm text-warning">{item.period}</p>
          <h3 className="font-semibold">{item.school}</h3>
          <p className="text-sm text-muted-foreground">{item.degree}</p>
        </li>
      ))}
    </ul>
  );
}

function Contact() {
  return (
    <ul className="space-y-2 text-sm">
      <li>
        email: <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
      </li>
      <li>
        linkedin: <TextLink href={profile.linkedin}>{profile.linkedin}</TextLink>
      </li>
    </ul>
  );
}

export const sections: Record<(typeof SECTION_COMMANDS)[number], () => ReactNode> = {
  whoami: Whoami,
  experience: Experience,
  projects: Projects,
  skills: Skills,
  education: Education,
  contact: Contact,
};

export function CommandOutput({ command, input }: { command: Command | "unknown"; input: string }) {
  if (command === "unknown") {
    return (
      <p className="break-all text-sm text-danger">
        {input}: command not found. Type <span className="font-semibold">help</span>.
      </p>
    );
  }
  if (command === "help") {
    return <p className="text-sm">{COMMANDS.join("  ")}</p>;
  }
  if (command === "theme" || command === "clear") {
    return <p className="text-sm text-muted-foreground">ok</p>;
  }
  const Section = sections[command];
  return <Section />;
}
