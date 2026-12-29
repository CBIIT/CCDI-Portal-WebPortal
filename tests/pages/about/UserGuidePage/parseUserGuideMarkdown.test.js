import parseUserGuideMarkdown, { formatUpdatedDate } from '../../../../src/pages/about/UserGuidePage/parseUserGuideMarkdown';

const sampleUserGuideMd = `---
title: CCDI Hub User Guide
version: "3.1.0"
date: "10/6/2026"
navTitles:
  - Introduction
  - Accessing Data through CCDI Explore
---

## Introduction

This document provides information about how to use the CCDI Hub.

## Accessing Data through CCDI Explore

Overview of Explore.

### Facet Search

Details about facet search.
`;

describe('parseUserGuideMarkdown', () => {
  it('parses frontmatter, updated date, and top-level sections', () => {
    const parsed = parseUserGuideMarkdown(sampleUserGuideMd);
    expect(parsed.title).toBe('CCDI Hub User Guide');
    expect(parsed.version).toBe('3.1.0');
    expect(parsed.updatedDateLabel).toBe('OCTOBER 6, 2026');
    expect(parsed.navTitles).toEqual(['Introduction', 'Accessing Data through CCDI Explore']);
    expect(parsed.sections).toHaveLength(2);
    expect(parsed.sections[0].id).toBe('introduction');
    expect(parsed.sections[0].content).toContain('CCDI Hub');
    expect(parsed.sections[1].subsections).toHaveLength(1);
    expect(parsed.sections[1].subsections[0].title).toBe('Facet Search');
  });

  it('formats dates and handles empty input safely', () => {
    expect(formatUpdatedDate('12/12/2025')).toBe('DECEMBER 12, 2025');
    const empty = parseUserGuideMarkdown('');
    expect(empty.title).toBe('CCDI Hub User Guide');
    expect(empty.sections).toEqual([]);
  });
});
