import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import UserGuideView from '../../../../src/pages/about/UserGuidePage/UserGuideView';
import parseUserGuideMarkdown from '../../../../src/pages/about/UserGuidePage/parseUserGuideMarkdown';

const sampleMd = `---
title: CCDI Hub User Guide
version: "3.1.0"
date: "10/6/2026"
---

## Introduction

Welcome to the CCDI Hub User Guide.

## Contact Information

Email the CCDI mailbox.
`;

describe('UserGuideView', () => {
  beforeEach(() => {
    window.scrollTo = jest.fn();
  });

  it('renders the header, updated date, sidebar nav, PDF button, and collapsible sections', () => {
    const data = parseUserGuideMarkdown(sampleMd);
    render(<UserGuideView data={data} />);

    expect(screen.getByRole('heading', { level: 1, name: 'CCDI Hub User Guide' })).toBeInTheDocument();
    expect(screen.getByText('UPDATED OCTOBER 6, 2026')).toBeInTheDocument();
    expect(screen.getByText('IN THIS SECTION')).toBeInTheDocument();

    const pdfLink = screen.getByRole('link', { name: /VIEW PDF/i });
    expect(pdfLink).toHaveAttribute('href', '/user-guide.pdf');
    expect(pdfLink).toHaveAttribute('target', '_blank');

    expect(screen.getByText(/Welcome to the CCDI Hub User Guide/)).toBeInTheDocument();

    const introToggle = screen.getByRole('button', { name: 'Introduction', expanded: true });
    fireEvent.click(introToggle);
    expect(screen.queryByText(/Welcome to the CCDI Hub User Guide/)).not.toBeInTheDocument();
  });
});
