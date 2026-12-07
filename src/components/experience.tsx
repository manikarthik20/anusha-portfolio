import Image from "next/image";
import { Landmark, Plug, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Security & identity",
    body: "RBAC, MFA, JWT, OAuth2, SAML, and LDAP—hardening auth flows and session lifecycle for regulated and enterprise users.",
  },
  {
    icon: Landmark,
    title: "Banking & CBS",
    body: "Core Banking System work: accounts, transactions, and compliance-oriented workflows integrated with authentication services.",
  },
  {
    icon: Plug,
    title: "Integrations & platforms",
    body: "APIs that connect operational data from Jira, Git, Teams, and similar systems into unified backend surfaces.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
          Experience
        </h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {siteConfig.experienceYears} in software engineering
        </p>
        <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
          I&apos;ve delivered Java and Spring Boot services for clients across{" "}
          <strong className="text-slate-900 dark:text-white">Mumbai, Hyderabad, and Dehradun</strong>—from fintech and
          banking platforms to internal analytics and construction operations. Day to day I lean on{" "}
          <strong className="text-slate-900 dark:text-white">Spring Security</strong>,{" "}
          <strong className="text-slate-900 dark:text-white">Redis</strong> for sessions, and disciplined API design so
          teams can ship safely and iterate quickly.
        </p>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {highlights.map((h) => {
            const Icon = h.icon;
            return (
              <li
                key={h.title}
                className="rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/80 p-6 shadow-md dark:border-slate-700 dark:from-slate-900 dark:to-slate-950"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{h.body}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-16">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Awards &amp; recognition</h3>
          {siteConfig.awards.map((award) => (
            <article
              key={`${award.organization}-${award.title}-${award.date}`}
              className="mt-6 grid overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md dark:border-slate-700 dark:bg-slate-900 md:grid-cols-[minmax(0,1fr)_280px]"
            >
              <div className="p-6 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                  {award.date} · {award.organization}
                </p>
                <h4 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">{award.title}</h4>
                <p className="mt-3 max-w-xl leading-relaxed text-slate-600 dark:text-slate-300">
                  {award.description}
                </p>
              </div>
              <div className="relative min-h-64 bg-slate-100 dark:bg-slate-800">
                <Image
                  src={award.image}
                  alt={`${award.title} award presented to Anusha Jagari by ${award.organization}, ${award.date}`}
                  fill
                  sizes="(min-width: 768px) 280px, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 space-y-10">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Roles</h3>
          <ol className="relative space-y-10 border-l border-slate-200 pl-8 dark:border-slate-700">
            {siteConfig.jobs.map((job) => (
              <li key={`${job.company}-${job.period}`} className="relative">
                <span className="absolute -left-[39px] mt-1.5 h-3 w-3 rounded-full border-2 border-violet-600 bg-white dark:border-violet-400 dark:bg-slate-950" />
                <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{job.role}</p>
                    <p className="text-sm text-violet-600 dark:text-violet-400">
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{job.period}</p>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
