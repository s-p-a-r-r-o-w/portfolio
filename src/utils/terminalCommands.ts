import {
  capabilities,
  certifications,
  experience,
  profile,
  projects,
  skillCategories,
} from '../data.ts';

export interface TerminalOutput {
  lines: string[];
  projectId?: string;
  isClear?: boolean;
}

export const QUICK_PROMPTS = [
  'what can you build?',
  'flagship systems?',
  'experience & impact?',
  'stack & certs?',
] as const;

export function resolveTerminalCommand(rawInput: string): TerminalOutput {
  const query = rawInput.trim().toLowerCase();

  if (!query) {
    return {
      lines: ['Type a command or pick a prompt below. Try `help`.'],
    };
  }

  if (query === 'clear' || query === 'cls') {
    return { lines: [], isClear: true };
  }

  if (query === 'help' || query === '?') {
    return {
      lines: [
        'Available commands:',
        '  whoami       - role, focus & location',
        '  capabilities - 4 core engineering pillars',
        '  systems      - completed flagship projects',
        '  experience   - PwC India, Pivotree & Bridge timeline',
        '  skills       - audited production stack',
        '  certs        - 7 verified certifications',
        '  contact      - email, GitHub, LinkedIn & Resume PDF',
        '  clear        - reset terminal output',
      ],
    };
  }

  const matchedProject = projects.find(
    (p) =>
      query.includes(p.id) ||
      query.includes(p.title.toLowerCase()) ||
      (p.id === 'pileup-street-ace' && (query.includes('pileup') || query.includes('street ace'))) ||
      (p.id === 'kibana-mcp-server' &&
        (query.includes('kibana') || query.includes('bifrost') || query.includes('mcp')))
  );

  if (matchedProject) {
    return {
      lines: [
        `[${matchedProject.category}] ${matchedProject.title}`,
        matchedProject.tagline,
        `Flow: ${matchedProject.architectureFlow.join(' -> ')}`,
        `Stack: ${matchedProject.tags.join(', ')}`,
      ],
      projectId: matchedProject.id,
    };
  }

  if (
    query.includes('build') ||
    query.includes('capabilit') ||
    query.includes('potential') ||
    query.includes('multi-agent') ||
    query.includes('architecture') ||
    query.includes('orchestrat')
  ) {
    return {
      lines: capabilities.map((c, idx) => `[0${idx + 1}] ${c.title} — ${c.subtitle}`),
    };
  }

  if (query.includes('system') || query.includes('project') || query === 'ls') {
    return {
      lines: [
        ...projects.map((p, idx) => `[0${idx + 1}] ${p.title} (${p.category})`),
        'Tip: ask about any system by name (e.g. "how is SiteLedger built?").',
      ],
    };
  }

  if (
    query.includes('experience') ||
    query.includes('impact') ||
    query.includes('pwc') ||
    query.includes('pivotree') ||
    query.includes('bridge')
  ) {
    return {
      lines: experience.map((e) => `${e.role} @ ${e.company} (${e.period})`),
    };
  }

  if (query.includes('stack') || query.includes('skill') || query.includes('cert')) {
    const topSkills = skillCategories
      .slice(0, 3)
      .map((cat) => `${cat.label}: ${cat.skills.slice(0, 5).map((s) => s.title).join(', ')}`);
    const topCerts = certifications.slice(0, 4).map((c) => `✓ ${c.title} (${c.issuer})`);
    if (query === 'certs' || query === 'certifications') {
      return { lines: certifications.map((c) => `✓ ${c.title} — ${c.issuer} (${c.date})`) };
    }
    if (query === 'skills') {
      return {
        lines: skillCategories.map(
          (cat) => `${cat.label}: ${cat.skills.map((s) => s.title).join(', ')}`
        ),
      };
    }
    return { lines: [...topSkills, '---', ...topCerts] };
  }

  if (query.includes('whoami') || query.includes('about') || query.includes('saravanan')) {
    return {
      lines: [
        `${profile.name} — ${profile.headline}`,
        profile.badgeText,
        `Location: ${profile.location}`,
      ],
    };
  }

  if (query.includes('contact') || query.includes('email') || query.includes('hire') || query.includes('resume')) {
    return {
      lines: [
        `Email:    ${profile.email}`,
        `LinkedIn: ${profile.linkedin}`,
        `GitHub:   ${profile.github}`,
        `Resume:   ${profile.resumeUrl}`,
      ],
    };
  }

  return {
    lines: [`command not found: ${rawInput.trim()}. Type 'help' for available commands.`],
  };
}
