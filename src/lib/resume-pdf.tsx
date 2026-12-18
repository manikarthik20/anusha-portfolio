import "./register-resume-fonts";

import { Document, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { siteConfig } from "@/lib/site-config";

const FONT = "Inter";

const PAGE_MARGIN_H = 32;
const GAP_SECTION = 5;

const colors = {
  text: "#111827",
  muted: "#4b5563",
  accent: "#0b5f4e", // deep teal — section titles, headline
  accentBright: "#0d7a63", // brighter teal — dots, divider, tech
  rule: "#E5E7EB",
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 24,
    paddingBottom: 28,
    paddingHorizontal: PAGE_MARGIN_H,
    fontFamily: FONT,
    fontSize: 10.25,
    fontWeight: 400,
    color: colors.text,
    lineHeight: 1.34,
  },
  headerBlock: {
    marginBottom: GAP_SECTION,
  },
  headerDivider: {
    height: 2,
    backgroundColor: colors.accentBright,
    marginTop: 7,
    width: 46,
    borderRadius: 2,
  },
  name: {
    fontSize: 20,
    fontFamily: FONT,
    fontWeight: 700,
    color: colors.text,
    marginBottom: 9,
    letterSpacing: 0.12,
  },
  headlineTitle: {
    fontSize: 10.5,
    fontFamily: FONT,
    fontWeight: 600,
    color: colors.accent,
    lineHeight: 1.4,
  },
  sectionTitle: {
    fontSize: 10.5,
    fontFamily: FONT,
    fontWeight: 700,
    color: colors.accent,
    textTransform: "uppercase",
    letterSpacing: 0.85,
    marginTop: GAP_SECTION + 1,
    marginBottom: 4,
    paddingBottom: 3,
    borderBottomWidth: 1,
    borderBottomColor: colors.rule,
  },
  summaryLine: {
    fontSize: 9.8,
    fontFamily: FONT,
    fontWeight: 400,
    color: colors.muted,
    marginBottom: 3,
    lineHeight: 1.3,
  },
  jobBlock: {
    marginBottom: 5,
  },
  jobRole: {
    fontFamily: FONT,
    fontWeight: 700,
    fontSize: 10.5,
    lineHeight: 1.35,
  },
  jobMeta: {
    fontSize: 9.5,
    color: colors.muted,
    marginBottom: 2,
    fontFamily: FONT,
    fontWeight: 400,
    lineHeight: 1.4,
  },
  jobNote: {
    fontSize: 8.5,
    color: colors.muted,
    marginBottom: 2,
    fontFamily: FONT,
    fontWeight: 400,
    lineHeight: 1.4,
  },
  bulletText: {
    fontSize: 9.8,
    fontFamily: FONT,
    fontWeight: 400,
    color: colors.muted,
    lineHeight: 1.3,
    marginBottom: 1.5,
    paddingLeft: 8,
  },
  eduDegree: {
    fontFamily: FONT,
    fontWeight: 700,
    fontSize: 10.2,
    marginTop: 3,
    color: colors.text,
    lineHeight: 1.35,
  },
  eduMeta: {
    fontSize: 9.8,
    fontFamily: FONT,
    fontWeight: 400,
    color: colors.muted,
    marginTop: 3,
    lineHeight: 1.48,
  },
  footer: {
    position: "absolute",
    bottom: 16,
    left: PAGE_MARGIN_H,
    right: PAGE_MARGIN_H,
    fontSize: 7.5,
    fontFamily: FONT,
    fontWeight: 400,
    color: colors.muted,
    textAlign: "center",
  },
  /** ATS variant: single column, no boxes/backgrounds, plain black text. */
  atsContactLine: {
    fontSize: 9.5,
    fontFamily: FONT,
    fontWeight: 400,
    color: colors.text,
    marginBottom: 2,
    lineHeight: 1.5,
  },
  contactLink: {
    color: colors.accentBright,
    fontFamily: FONT,
    fontWeight: 600,
    textDecoration: "underline",
  },
  contactSep: {
    color: colors.muted,
  },
  atsSkillLabel: {
    fontSize: 9.6,
    fontFamily: FONT,
    fontWeight: 700,
    color: colors.text,
  },
  atsSkillValue: {
    fontSize: 9.6,
    fontFamily: FONT,
    fontWeight: 400,
    color: colors.text,
    lineHeight: 1.28,
  },
});

function resumeText(value: string): string {
  return value.replace(/[–—]/g, "-");
}

function Bullet({ children }: { children: string }) {
  return <Text style={styles.bulletText}>{`- ${resumeText(children)}`}</Text>;
}

function JobBlock({ job }: { job: (typeof siteConfig.jobs)[number] }) {
  const awards = siteConfig.awards.filter((award) => award.organization === job.company);

  return (
    <View style={styles.jobBlock} wrap={false}>
      <Text style={styles.jobRole}>{resumeText(job.role)}</Text>
      <Text style={styles.jobMeta}>
        {resumeText(`${job.company} | ${job.location} | ${job.period}`)}
      </Text>
      {"note" in job && typeof job.note === "string" && job.note ? (
        <Text style={styles.jobNote}>{resumeText(job.note)}</Text>
      ) : null}
      {job.bullets.map((b) => (
        <Bullet key={b}>{b}</Bullet>
      ))}
      {awards.map((award) => (
        <Bullet key={`${award.organization}-${award.title}-${award.date}`}>
          {`${award.title} recognition (${award.date}): ${award.description}`}
        </Bullet>
      ))}
    </View>
  );
}

function buildSummaryLines(): string[] {
  const y = siteConfig.experienceYears;
  return [
    `Java backend developer with ${y} of experience building banking and enterprise systems using Java, Spring Boot, microservices, and REST APIs.`,
    "Delivered Core Banking workflows, secure authentication and SSO, Redis-backed sessions, and integrations with Jira, Git, and Microsoft Teams.",
  ];
}

function PageFooter() {
  return (
    <Text
      style={styles.footer}
      fixed
      render={({ pageNumber, totalPages }) =>
        `${siteConfig.name} - Page ${pageNumber} of ${totalPages}`
      }
    />
  );
}

/** Single-column, ATS-safe body: plain flow, standard headings, no sidebar/boxes. */
function ResumeBody() {
  const summaryLines = buildSummaryLines();
  const phone = siteConfig.phone?.trim();
  const gh = siteConfig.githubUrl?.trim();
  const sep = <Text style={styles.contactSep}>{"   |   "}</Text>;

  return (
    <Page size="A4" style={styles.page}>
      <View style={styles.headerBlock}>
        <Text style={styles.name}>{siteConfig.name}</Text>
        <Text style={styles.headlineTitle}>{siteConfig.resumeHeadlineRole}</Text>
        <Text style={styles.atsContactLine}>{siteConfig.resumeHeadlineStack}</Text>
        <View style={styles.headerDivider} />
      </View>

      <Text style={styles.atsContactLine}>
        {phone ? (
          <>
            {phone}
            {sep}
          </>
        ) : null}
        <Link src={`mailto:${siteConfig.email}`} style={styles.contactLink}>
          {siteConfig.email}
        </Link>
        {sep}
        {siteConfig.location}
      </Text>
      <Text style={styles.atsContactLine}>
        <Link src={siteConfig.linkedin} style={styles.contactLink}>
          LinkedIn Profile
        </Link>
        {gh ? (
          <>
            {sep}
            <Link src={gh} style={styles.contactLink}>
              GitHub
            </Link>
          </>
        ) : null}
      </Text>

      <Text style={styles.sectionTitle}>Summary</Text>
      {summaryLines.map((line, i) => (
        <Text key={`ats-s-${i}`} style={styles.summaryLine}>
          {line}
        </Text>
      ))}

      <Text style={styles.sectionTitle}>Skills</Text>
      {siteConfig.skillCategories.map((cat) => (
        <Text key={cat.title} style={styles.atsSkillValue}>
          <Text style={styles.atsSkillLabel}>{cat.title}: </Text>
          {cat.items.join(", ")}
        </Text>
      ))}

      <Text style={styles.sectionTitle}>Experience</Text>
      {siteConfig.jobs.map((job) => (
        <JobBlock key={`ats-${job.company}-${job.period}`} job={job} />
      ))}

      <Text style={styles.sectionTitle}>Education</Text>
      <Text style={styles.eduDegree}>{resumeText(siteConfig.education.degree)}</Text>
      <Text style={styles.eduMeta}>{resumeText(siteConfig.education.institution)}</Text>
      {siteConfig.education.period ? (
        <Text style={styles.eduMeta}>{resumeText(siteConfig.education.period)}</Text>
      ) : null}

      <Text style={styles.sectionTitle}>Languages</Text>
      <Text style={styles.eduMeta}>{siteConfig.languages.join(", ")}</Text>

      <PageFooter />
    </Page>
  );
}

/** Single-column modern resume — ATS-safe and recruiter-friendly (served at /api/resume). */
export function ResumePdfDocument() {
  const docTitle = `${siteConfig.name} - ${siteConfig.resumeHeadlineRole}`;
  return (
    <Document title={docTitle} author={siteConfig.name} subject="Resume">
      <ResumeBody />
    </Document>
  );
}
