import { ResumeData, ResumeProjectItem, ResumeTechnicalSkills, ResumeEducation } from '../types';
import { initialResumeData } from '../data/profileData';

/**
 * Sanitizes and provides safe default values for ResumeData to prevent runtime errors
 * when reading from localStorage or incomplete user input.
 */
export function sanitizeResumeData(data?: Partial<ResumeData> | null, fallback: ResumeData = initialResumeData): ResumeData {
  const defaultData: ResumeData = fallback;

  if (!data) return defaultData;

  const skills: ResumeTechnicalSkills = {
    programming: data.skills?.programming ?? defaultData.skills.programming,
    backend: data.skills?.backend ?? defaultData.skills.backend,
    database: data.skills?.database ?? defaultData.skills.database,
    apiArchitecture: data.skills?.apiArchitecture ?? defaultData.skills.apiArchitecture,
    dsaCsCore: data.skills?.dsaCsCore ?? defaultData.skills.dsaCsCore,
    webFrontend: data.skills?.webFrontend ?? defaultData.skills.webFrontend,
    toolsDevOps: data.skills?.toolsDevOps ?? defaultData.skills.toolsDevOps,
  };

  const education: ResumeEducation = {
    degree: data.education?.degree ?? defaultData.education.degree,
    institution: data.education?.institution ?? defaultData.education.institution,
    location: data.education?.location ?? defaultData.education.location,
    period: data.education?.period ?? defaultData.education.period,
    grade: data.education?.grade ?? defaultData.education.grade,
    coursework: data.education?.coursework ?? defaultData.education.coursework,
  };

  const projects: ResumeProjectItem[] = Array.isArray(data.projects)
    ? data.projects.map((p, idx) => ({
        id: p.id || `proj-${idx}-${Date.now()}`,
        title: p.title || '',
        technologies: p.technologies || '',
        bullets: Array.isArray(p.bullets) ? p.bullets.filter((b) => typeof b === 'string' && b.trim().length > 0) : [],
        link: p.link || '',
      }))
    : defaultData.projects;

  const achievements: string[] = Array.isArray(data.achievements)
    ? data.achievements.filter((a) => typeof a === 'string' && a.trim().length > 0)
    : defaultData.achievements;

  return {
    name: data.name?.trim() || defaultData.name,
    headline: data.headline?.trim() || defaultData.headline,
    email: data.email?.trim() || defaultData.email,
    phone: data.phone?.trim() || defaultData.phone,
    location: data.location?.trim() || defaultData.location,
    githubUrl: data.githubUrl?.trim() || defaultData.githubUrl,
    linkedinUrl: data.linkedinUrl?.trim() || defaultData.linkedinUrl,
    careerGoal: data.careerGoal?.trim() || defaultData.careerGoal,
    summary: data.summary?.trim() || defaultData.summary,
    skills,
    projects,
    education,
    achievements,
  };
}

/**
 * Formats ResumeData into a clean, professional, recruiter-friendly Plain Text resume.
 * Ideal for .txt export, clipboard pasting into plain text forms, email, and Notepad.
 */
export function formatPlainTextResume(rawResume: ResumeData): string {
  const resume = sanitizeResumeData(rawResume);
  const sections: string[] = [];

  // 1. Header (Name, Headline, Contact Information)
  const contactParts: string[] = [];
  if (resume.location) contactParts.push(`Location: ${resume.location}`);
  if (resume.email) contactParts.push(`Email: ${resume.email}`);
  if (resume.phone) contactParts.push(`Phone: ${resume.phone}`);

  const linkParts: string[] = [];
  if (resume.githubUrl) linkParts.push(`GitHub: ${resume.githubUrl}`);
  if (resume.linkedinUrl) linkParts.push(`LinkedIn: ${resume.linkedinUrl}`);

  const headerLines: string[] = [
    resume.name.toUpperCase(),
    resume.headline,
    contactParts.join(' | '),
  ];
  if (linkParts.length > 0) {
    headerLines.push(linkParts.join(' | '));
  }
  sections.push(headerLines.join('\n'));

  // 2. Professional Summary
  if (resume.summary) {
    sections.push(
      `PROFESSIONAL SUMMARY\n--------------------------------------------------------------------------------\n${resume.summary}`
    );
  }

  // 3. Technical Skills (grouped by category)
  const skillLines: string[] = [];
  if (resume.skills.programming) skillLines.push(`* Programming Languages : ${resume.skills.programming}`);
  if (resume.skills.backend) skillLines.push(`* Backend Frameworks    : ${resume.skills.backend}`);
  if (resume.skills.database) skillLines.push(`* Databases & Storage   : ${resume.skills.database}`);
  if (resume.skills.apiArchitecture) skillLines.push(`* API & Architecture    : ${resume.skills.apiArchitecture}`);
  if (resume.skills.dsaCsCore) skillLines.push(`* CS Core & DSA         : ${resume.skills.dsaCsCore}`);
  if (resume.skills.webFrontend) skillLines.push(`* Web & Frontend        : ${resume.skills.webFrontend}`);
  if (resume.skills.toolsDevOps) skillLines.push(`* Tools & DevOps        : ${resume.skills.toolsDevOps}`);

  if (skillLines.length > 0) {
    sections.push(
      `TECHNICAL SKILLS\n--------------------------------------------------------------------------------\n${skillLines.join('\n')}`
    );
  }

  // 4. Projects (and problem solving)
  const validProjects = resume.projects.filter((p) => p.title.trim().length > 0);
  if (validProjects.length > 0) {
    const projectBlocks = validProjects.map((p) => {
      const pLines: string[] = [p.title];
      if (p.technologies) pLines.push(`Technologies: ${p.technologies}`);
      if (p.link) pLines.push(`Link: ${p.link}`);
      p.bullets.forEach((b) => pLines.push(`- ${b}`));
      return pLines.join('\n');
    });

    sections.push(
      `PROJECTS\n--------------------------------------------------------------------------------\n${projectBlocks.join('\n\n')}`
    );
  }

  // 5. Education
  if (resume.education && (resume.education.degree || resume.education.institution)) {
    const eduLines: string[] = [];
    if (resume.education.degree) eduLines.push(resume.education.degree);

    const instLineParts: string[] = [];
    if (resume.education.institution) instLineParts.push(resume.education.institution);
    if (resume.education.location) instLineParts.push(resume.education.location);
    if (resume.education.period) instLineParts.push(resume.education.period);
    if (instLineParts.length > 0) eduLines.push(instLineParts.join(', '));

    if (resume.education.grade) eduLines.push(`Cumulative Grade: ${resume.education.grade}`);
    if (resume.education.coursework) eduLines.push(`Relevant Coursework: ${resume.education.coursework}`);

    sections.push(
      `EDUCATION\n--------------------------------------------------------------------------------\n${eduLines.join('\n')}`
    );
  }

  // 6. Certifications and Achievements (only when verified exist)
  const validAchievements = resume.achievements.filter((a) => a.trim().length > 0);
  if (validAchievements.length > 0) {
    const achLines = validAchievements.map((a) => `- ${a}`);
    sections.push(
      `ACHIEVEMENTS & RECOGNITION\n--------------------------------------------------------------------------------\n${achLines.join('\n')}`
    );
  }

  return sections.join('\n\n') + '\n';
}

/**
 * Formats ResumeData into clean, professional GitHub-flavored Markdown.
 * Ideal for .md export, GitHub repository dossiers, and raw markdown viewing.
 */
export function formatMarkdownResume(rawResume: ResumeData): string {
  const resume = sanitizeResumeData(rawResume);
  const sections: string[] = [];

  // 1. Header (Name, Headline, Contact Links)
  const contactItems: string[] = [];
  if (resume.location) contactItems.push(`📍 ${resume.location}`);
  if (resume.email) contactItems.push(`✉️ [${resume.email}](mailto:${resume.email})`);
  if (resume.phone) contactItems.push(`📱 ${resume.phone}`);

  const linkItems: string[] = [];
  if (resume.githubUrl) linkItems.push(`🔗 [GitHub](${resume.githubUrl})`);
  if (resume.linkedinUrl) linkItems.push(`💼 [LinkedIn](${resume.linkedinUrl})`);

  const headerLines: string[] = [
    `# ${resume.name}`,
    `**${resume.headline}**\n`,
    contactItems.join(' | '),
  ];
  if (linkItems.length > 0) {
    headerLines.push(linkItems.join(' | '));
  }
  sections.push(headerLines.join('  \n'));

  // 2. Professional Summary
  if (resume.summary) {
    sections.push(`## Professional Summary\n${resume.summary}`);
  }

  // 3. Technical Skills
  const skillItems: string[] = [];
  if (resume.skills.programming) skillItems.push(`- **Programming Languages:** ${resume.skills.programming}`);
  if (resume.skills.backend) skillItems.push(`- **Backend Frameworks:** ${resume.skills.backend}`);
  if (resume.skills.database) skillItems.push(`- **Databases & Storage:** ${resume.skills.database}`);
  if (resume.skills.apiArchitecture) skillItems.push(`- **API & Architecture:** ${resume.skills.apiArchitecture}`);
  if (resume.skills.dsaCsCore) skillItems.push(`- **CS Core & DSA:** ${resume.skills.dsaCsCore}`);
  if (resume.skills.webFrontend) skillItems.push(`- **Web & Frontend:** ${resume.skills.webFrontend}`);
  if (resume.skills.toolsDevOps) skillItems.push(`- **Tools & DevOps:** ${resume.skills.toolsDevOps}`);

  if (skillItems.length > 0) {
    sections.push(`## Technical Skills\n${skillItems.join('\n')}`);
  }

  // 4. Projects
  const validProjects = resume.projects.filter((p) => p.title.trim().length > 0);
  if (validProjects.length > 0) {
    const projectBlocks = validProjects.map((p, idx) => {
      const pLines: string[] = [`### ${idx + 1}. ${p.title}`];
      if (p.technologies) pLines.push(`**Technologies:** *${p.technologies}*`);
      if (p.link) pLines.push(`**Repository / Link:** [${p.link}](${p.link})`);
      p.bullets.forEach((b) => pLines.push(`- ${b}`));
      return pLines.join('  \n');
    });

    sections.push(`## Projects\n\n${projectBlocks.join('\n\n')}`);
  }

  // 5. Education
  if (resume.education && (resume.education.degree || resume.education.institution)) {
    const eduLines: string[] = [];
    if (resume.education.degree) eduLines.push(`**${resume.education.degree}**`);

    const subLineParts: string[] = [];
    if (resume.education.institution) subLineParts.push(resume.education.institution);
    if (resume.education.location) subLineParts.push(resume.education.location);
    if (resume.education.period) subLineParts.push(`(${resume.education.period})`);
    if (subLineParts.length > 0) eduLines.push(`*${subLineParts.join(', ')}*`);

    if (resume.education.grade) eduLines.push(`**Grade:** ${resume.education.grade}`);
    if (resume.education.coursework) eduLines.push(`*Relevant Coursework:* ${resume.education.coursework}`);

    sections.push(`## Education\n${eduLines.join('  \n')}`);
  }

  // 6. Achievements & Recognition
  const validAchievements = resume.achievements.filter((a) => a.trim().length > 0);
  if (validAchievements.length > 0) {
    const achLines = validAchievements.map((a) => `- ${a}`);
    sections.push(`## Achievements & Recognition\n${achLines.join('\n')}`);
  }

  return sections.join('\n\n---\n\n') + '\n';
}
