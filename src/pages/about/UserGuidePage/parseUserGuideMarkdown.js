import matter from 'gray-matter';

const MONTH_NAMES = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER',
];

function slugifyHeading(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Formats a frontmatter date like "10/6/2026" into "OCTOBER 6, 2026".
 * Falls back to the uppercased raw string if it cannot be parsed.
 */
export function formatUpdatedDate(rawDate) {
  const str = String(rawDate || '').trim();
  if (!str) {
    return '';
  }
  const slashMatch = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (slashMatch) {
    const monthIdx = parseInt(slashMatch[1], 10) - 1;
    const day = parseInt(slashMatch[2], 10);
    const year = slashMatch[3];
    if (monthIdx >= 0 && monthIdx < 12) {
      return `${MONTH_NAMES[monthIdx]} ${day}, ${year}`;
    }
  }
  return str.toUpperCase();
}

function parseSubsections(sectionBody) {
  const lines = String(sectionBody || '').split('\n');
  const introLines = [];
  const subsections = [];
  let currentSub = null;

  lines.forEach((line) => {
    const subMatch = line.match(/^###\s+(.+)$/);
    if (subMatch) {
      if (currentSub) {
        currentSub.content = currentSub.lines.join('\n').trim();
        delete currentSub.lines;
        subsections.push(currentSub);
      }
      const title = subMatch[1].trim();
      currentSub = {
        id: slugifyHeading(title),
        title,
        lines: [],
      };
    } else if (currentSub) {
      currentSub.lines.push(line);
    } else {
      introLines.push(line);
    }
  });

  if (currentSub) {
    currentSub.content = currentSub.lines.join('\n').trim();
    delete currentSub.lines;
    subsections.push(currentSub);
  }

  return {
    content: introLines.join('\n').trim(),
    subsections,
  };
}

/**
 * Parses userGuideData.md into structured frontmatter and ## / ### sections.
 */
export default function parseUserGuideMarkdown(rawMarkdown) {
  if (!rawMarkdown || typeof rawMarkdown !== 'string') {
    return {
      title: 'CCDI Hub User Guide',
      version: '',
      date: '',
      updatedDateLabel: '',
      pdfUrl: '/user-guide.pdf',
      headerImg: '',
      navTitles: [],
      sections: [],
    };
  }

  const parsed = matter(rawMarkdown);
  const fm = parsed.data || {};
  const body = String(parsed.content || '').replace(/\r\n/g, '\n');

  const lines = body.split('\n');
  const sections = [];
  let currentSection = null;

  lines.forEach((line) => {
    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      if (currentSection) {
        const { content, subsections } = parseSubsections(currentSection.lines.join('\n'));
        sections.push({
          id: currentSection.id,
          title: currentSection.title,
          content,
          subsections,
        });
      }
      const title = h2Match[1].trim();
      currentSection = {
        id: slugifyHeading(title),
        title,
        lines: [],
      };
    } else if (currentSection) {
      currentSection.lines.push(line);
    }
  });

  if (currentSection) {
    const { content, subsections } = parseSubsections(currentSection.lines.join('\n'));
    sections.push({
      id: currentSection.id,
      title: currentSection.title,
      content,
      subsections,
    });
  }

  const navTitles = Array.isArray(fm.navTitles) && fm.navTitles.length > 0
    ? fm.navTitles.map((t) => String(t).trim()).filter(Boolean)
    : sections.map((s) => s.title);

  return {
    title: fm.title ? String(fm.title).trim() : 'CCDI Hub User Guide',
    version: fm.version ? String(fm.version).trim() : '',
    date: fm.date ? String(fm.date).trim() : '',
    updatedDateLabel: formatUpdatedDate(fm.date),
    pdfUrl: fm.pdfUrl ? String(fm.pdfUrl).trim() : '/user-guide.pdf',
    headerImg: fm.headerImg ? String(fm.headerImg).trim() : '',
    navTitles,
    sections,
  };
}
