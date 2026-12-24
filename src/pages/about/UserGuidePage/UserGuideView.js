import React, { useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import faqHeaderImg from '../../../assets/about/faq-header.svg';
import faqChevronIcon from '../../../assets/icons/Faq_Accordion_Chevron.svg';
import userGuidePdfIcon from '../../../assets/icons/User_Guide_Pdf_Icon.svg';
import UserGuideMarkdown from './UserGuideMarkdown';

const UserGuideContainer = styled.div`
  width: 100%;

  .userGuideHeaderContainer {
    width: 1142px;
    height: 140px;
    margin: 0 auto;
    background-image: url(${(props) => props.headerImg || faqHeaderImg});
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    background-color: #0B7F8B;
    border-radius: 0 0 20px 20px;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;

    @media (max-width: 1186px) {
      width: auto;
      margin: 0 16px;
    }
  }

  .userGuideHeaderText {
    margin: 0;
    padding: 0 16px;
    font-family: Poppins, sans-serif;
    font-weight: 600;
    font-style: normal;
    font-size: 35px;
    line-height: 38px;
    letter-spacing: 0;
    text-align: center;
    text-transform: none;

    @media (max-width: 767px) {
      font-size: 26px;
      line-height: 30px;
    }
  }
`;

const UserGuideBody = styled.div`
  margin: 0 auto;
  width: 1142px;
  max-width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  padding: 40px 0 80px 0;
  gap: 80px;

  @media (max-width: 1186px) {
    width: auto;
    margin: 0 16px;
    padding: 28px 0 60px 0;
    gap: 28px;
  }

  @media (max-width: 767px) {
    flex-direction: column;
    padding: 47px 0px 90px 0;
    gap: 24px;
  }

  .navSection {
    width: 270px;
    flex-shrink: 0;
    position: sticky;
    top: 24px;

    @media (max-width: 767px) {
      width: 100%;
      position: static;
    }
  }

  .navHeading {
    font-family: Poppins, sans-serif;
    font-weight: 500;
    font-style: normal;
    font-size: 18.5px;
    line-height: 26px;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    color: #5A6B73;
    margin: 0 0 10px 0;
    padding-bottom: 21px;
    border-bottom: 1px solid #D9E2E6;

    @media (max-width: 767px) {
      display: none;
    }
  }

  .navList {
    list-style: none;
    margin: 0;
    padding: 0;

    @media (max-width: 767px) {
      display: none;
    }
  }

  .mobileNav {
    display: none;
    position: relative;

    @media (max-width: 767px) {
      display: block;
    }
  }

  .mobileNavTrigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    padding: 14px 20px 14px 16px;
    border: 2px solid #08838D;
    border-radius: 5px;
    background: #FFFFFF;
    color: #477C90;
    -webkit-text-fill-color: #477C90;
    font-family: Poppins, sans-serif;
    font-weight: 500;
    font-style: normal;
    font-size: 18.5px;
    line-height: 26px;
    letter-spacing: -0.02em;
    text-align: left;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
  }

  .mobileNav.open .mobileNavTrigger {
    border-radius: 5px 5px 0 0;
    border-bottom-color: transparent;
  }

  .mobileNavChevron {
    flex-shrink: 0;
    width: 15px;
    height: 9px;
    margin-right: 4px;
    background-image: url(${faqChevronIcon});
    background-repeat: no-repeat;
    background-position: center;
    background-size: 15px 9px;
    transition: transform 0.15s ease;
  }

  .mobileNavChevron.up {
    transform: rotate(180deg);
  }

  .mobileNavMenu {
    position: absolute;
    top: calc(100% - 2px);
    left: 0;
    right: 0;
    z-index: 10;
    margin: 0;
    padding: 0;
    list-style: none;
    border: 2px solid #08838D;
    border-top: none;
    border-radius: 0 0 5px 5px;
    background: #FFFFFF;
    overflow: hidden;
  }

  .mobileNavOption {
    display: block;
    width: 100%;
    padding: 14px 16px;
    border: none;
    background: #FFFFFF;
    color: #477C90;
    -webkit-text-fill-color: #477C90;
    font-family: Poppins, sans-serif;
    font-weight: 500;
    font-style: normal;
    font-size: 18.5px;
    line-height: 26px;
    letter-spacing: -0.02em;
    text-align: left;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
  }

  .mobileNavOption.active {
    font-weight: 600;
  }

  .mobileNavMenu li:nth-child(odd) .mobileNavOption {
    background: #F4F5F5;
  }

  .mobileNavMenu li:nth-child(even) .mobileNavOption {
    background: #FFFFFF;
  }

  .navItem {
    border-bottom: 1px solid #D9E2E6;
  }

  .navButton {
    width: 100%;
    text-align: left;
    background: transparent;
    border: 0;
    padding: 10px 12px;
    font-family: Poppins, sans-serif;
    font-weight: 400;
    font-style: normal;
    font-size: 18.5px;
    line-height: 20px;
    letter-spacing: -0.002em;
    color: #477C90;
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease;

    &:hover {
      background-color: #F2F7F8;
      color: #477C90;
    }
  }

  .navButtonActive {
    background-color: #F2F7F8;
    font-family: Poppins, sans-serif;
    font-weight: 600;
    font-style: normal;
    font-size: 18.5px;
    line-height: 20px;
    letter-spacing: -0.002em;
    color: #477C90;
  }

  .pdfCard {
    margin-top: 79px;
    width: 278px;
    max-width: 100%;
    height: 148px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;
    opacity: 1;
    background-color: #EAF4F2;
    border: 1px solid #E1EAEE;
    border-radius: 0;
    padding: 20px 15px 30px 15px;
    text-align: center;

    @media (max-width: 767px) {
      width: 100%;
      margin-top: 47px;
    }
  }

  .pdfCardTitle {
    font-family: Inter, sans-serif;
    font-weight: 400;
    font-style: normal;
    font-size: 16px;
    line-height: 20px;
    letter-spacing: -0.02em;
    text-align: center;
    vertical-align: middle;
    color: #000000;
    margin: 0;
  }

  .pdfButton {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 167px;
    height: 41px;
    box-sizing: border-box;
    padding: 0 20px;
    opacity: 1;
    background-color: #05555C;
    color: #FFFFFF;
    border: 1.25px solid #05555C;
    border-radius: 5px;
    text-decoration: none;
    font-family: Poppins, sans-serif;
    font-weight: 600;
    font-size: 11px;
    letter-spacing: 0.06em;
    text-transform: uppercase;

    &:hover {
      background-color: #087D6F;
      color: #FFFFFF;
      text-decoration: none;
    }

    img {
      width: 17px;
      height: 15px;
    }
  }

  .contentSection {
    flex: 1;
    min-width: 0;
    width: 100%;
  }

  .updatedMeta {
    font-family: Inter, sans-serif;
    font-weight: 300;
    font-style: normal;
    font-size: 13px;
    line-height: 24px;
    letter-spacing: 0;
    text-transform: uppercase;
    color: #000000;
    margin: 0;
    padding-top: 2px;
    padding-bottom: 21px;

    @media (max-width: 767px) {
      text-align: center;
    }
  }

  .guideSection {
    margin-bottom: 16px;
    scroll-margin-top: 24px;
  }

  .sectionHeaderButton {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    background: transparent;
    border: 0;
    border-top: 1px solid #D9E2E6;
    padding: 14px 4px;
    text-align: left;
    cursor: pointer;
  }

  .sectionTitle {
    margin: 0;
    font-family: Poppins, sans-serif;
    font-weight: 600;
    font-style: normal;
    font-size: 22px;
    line-height: 26px;
    letter-spacing: 0;
    color: #536D70;

    @media (max-width: 767px) {
      font-size: 28px;
    }
  }

  .chevronIcon {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    transition: transform 0.2s ease;
  }

  .chevronOpen {
    transform: rotate(180deg);
  }

  .sectionContentBox {
    background-color: #EFF8F6;
    border-radius: 0;
    box-sizing: border-box;
    padding: 20px 24px;
    margin: 12px 34px 8px 0;

    @media (max-width: 767px) {
      margin-right: 0;
    }
    font-family: Inter, sans-serif;
    font-weight: 400;
    font-style: normal;
    font-size: 18px;
    line-height: 24px;
    letter-spacing: 0.01em;
    text-decoration: none;
    color: #000000;

    p {
      margin: 0 0 12px 0;

      &:last-child {
        margin-bottom: 0;
      }
    }

    ul,
    ol {
      margin: 0 0 12px 0;
      padding-left: 22px;

      &:last-child {
        margin-bottom: 0;
      }
    }

    li {
      margin-bottom: 6px;
    }

    a {
      color: #455299;
      font-weight: 600;
      text-decoration: underline;
      text-decoration-style: solid;
      text-underline-offset: 0;
      text-decoration-thickness: auto;
      text-underline-position: under;

      &:hover {
        color: #05555C;
      }
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0;
      background-color: #FFFFFF;
      font-size: 13px;
      line-height: 20px;
    }

    th,
    td {
      border: 1px solid #D9E2E6;
      padding: 10px 12px;
      text-align: left;
      vertical-align: top;
    }

    th {
      background-color: #FFFFFF;
      font-family: Poppins, sans-serif;
      font-weight: 600;
      color: #1D3E48;
    }

    tbody tr:nth-child(odd) {
      background-color: #EFF2F6;
    }

    .userGuideImageContainer {
      display: block;
      width: 100%;
      max-width: 100%;
      margin: 16px 0;
      overflow: hidden;
      box-sizing: border-box;
    }

    .userGuideImageContainer img,
    img {
      display: block;
      width: 100%;
      max-width: 100%;
      height: auto;
      object-fit: contain;
    }
  }

  .subsectionList {
    margin-top: 8px;
  }

  .subsectionHeaderButton {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    background: transparent;
    border: 0;
    border-top: 1px solid #D9E2E6;
    padding: 12px 4px;
    text-align: left;
    cursor: pointer;
  }

  .subsectionTitle {
    margin: 0;
    font-family: Poppins, sans-serif;
    font-weight: 600;
    font-size: 15px;
    line-height: 22px;
    color: #00707A;
  }
`;

const UserGuideView = ({ data }) => {
  const sections = useMemo(() => (Array.isArray(data && data.sections) ? data.sections : []), [data]);
  const [activeId, setActiveId] = useState(() => (sections[0] ? sections[0].id : ''));
  const [openSections, setOpenSections] = useState(() => {
    const initial = {};
    sections.forEach((sec, idx) => {
      initial[sec.id] = idx === 0;
    });
    return initial;
  });
  const [openSubsections, setOpenSubsections] = useState({});
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const mobileNavRef = useRef(null);
  const sectionRefs = useRef({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!mobileNavOpen) {
      return undefined;
    }
    const handlePointerDown = (event) => {
      if (mobileNavRef.current && !mobileNavRef.current.contains(event.target)) {
        setMobileNavOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileNavOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileNavOpen]);

  useEffect(() => {
    if (sections.length > 0 && !activeId) {
      setActiveId(sections[0].id);
    }
    setOpenSections((prev) => {
      const next = { ...prev };
      sections.forEach((sec, idx) => {
        if (next[sec.id] === undefined) {
          next[sec.id] = idx === 0;
        }
      });
      return next;
    });
  }, [sections, activeId]);

  const toggleSection = (id) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleSubsection = (key) => {
    setOpenSubsections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleNavClick = (section) => {
    setActiveId(section.id);
    setOpenSections((prev) => ({
      ...prev,
      [section.id]: true,
    }));
    const node = sectionRefs.current[section.id];
    if (node && typeof node.scrollIntoView === 'function') {
      node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleMobileNavSelect = (section) => {
    handleNavClick(section);
    setMobileNavOpen(false);
  };

  const activeSection = sections.find((sec) => sec.id === activeId);
  const mobileNavLabel = (activeSection && activeSection.title) || 'Select A Section';

  const pageTitle = (data && data.title) || 'CCDI Hub User Guide';
  const pdfUrl = (data && data.pdfUrl) || '/user-guide.pdf';
  const updatedDateLabel = data && data.updatedDateLabel;

  return (
    <UserGuideContainer headerImg={data && data.headerImg}>
      <div className="userGuideHeaderContainer">
        <h1 className="userGuideHeaderText">{pageTitle}</h1>
      </div>

      <UserGuideBody>
        <nav className="navSection" aria-label="User Guide Sections">
          <div className="navHeading">IN THIS SECTION</div>
          <div
            className={`mobileNav${mobileNavOpen ? ' open' : ''}`}
            ref={mobileNavRef}
          >
            <button
              type="button"
              className="mobileNavTrigger"
              onClick={() => setMobileNavOpen((open) => !open)}
              aria-expanded={mobileNavOpen}
              aria-haspopup="listbox"
              aria-label="In this section"
              data-testid="user-guide-mobile-nav"
            >
              <span>{mobileNavLabel}</span>
              <span
                className={`mobileNavChevron ${mobileNavOpen ? 'up' : 'down'}`}
                aria-hidden="true"
              />
            </button>
            {mobileNavOpen && (
              <ul className="mobileNavMenu" role="listbox" aria-label="In this section">
                {sections.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <li key={section.id} role="presentation">
                      <button
                        type="button"
                        role="option"
                        className={`mobileNavOption${isActive ? ' active' : ''}`}
                        aria-selected={isActive}
                        onClick={() => handleMobileNavSelect(section)}
                        data-testid={`user-guide-mobile-option-${section.id}`}
                      >
                        {section.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          <ul className="navList">
            {sections.map((section) => {
              const isActive = activeId === section.id;
              return (
                <li key={section.id} className="navItem">
                  <button
                    type="button"
                    className={`navButton${isActive ? ' navButtonActive' : ''}`}
                    onClick={() => handleNavClick(section)}
                  >
                    {section.title}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="pdfCard">
            <div className="pdfCardTitle">View full User Guide PDF</div>
            <a
              className="pdfButton"
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              VIEW PDF
              <img src={userGuidePdfIcon} alt="" />
            </a>
          </div>
        </nav>

        <div className="contentSection">
          {updatedDateLabel && (
            <div className="updatedMeta">{`UPDATED ${updatedDateLabel}`}</div>
          )}

          {sections.map((section) => {
            const isOpen = !!openSections[section.id];
            return (
              <section
                key={section.id}
                id={section.id}
                className="guideSection"
                ref={(el) => { sectionRefs.current[section.id] = el; }}
              >
                <button
                  type="button"
                  className="sectionHeaderButton"
                  aria-expanded={isOpen}
                  onClick={() => toggleSection(section.id)}
                >
                  <h2 className="sectionTitle">{section.title}</h2>
                  <img
                    src={faqChevronIcon}
                    alt=""
                    className={`chevronIcon${isOpen ? ' chevronOpen' : ''}`}
                  />
                </button>

                {isOpen && (
                  <>
                    {section.content && (
                      <div className="sectionContentBox">
                        <UserGuideMarkdown>{section.content}</UserGuideMarkdown>
                      </div>
                    )}

                    {section.subsections && section.subsections.length > 0 && (
                      <div className="subsectionList">
                        {section.subsections.map((sub) => {
                          const subKey = `${section.id}__${sub.id}`;
                          const isSubOpen = !!openSubsections[subKey];
                          return (
                            <div key={subKey}>
                              <button
                                type="button"
                                className="subsectionHeaderButton"
                                aria-expanded={isSubOpen}
                                onClick={() => toggleSubsection(subKey)}
                              >
                                <h3 className="subsectionTitle">{sub.title}</h3>
                                <img
                                  src={faqChevronIcon}
                                  alt=""
                                  className={`chevronIcon${isSubOpen ? ' chevronOpen' : ''}`}
                                />
                              </button>
                              {isSubOpen && sub.content && (
                                <div className="sectionContentBox">
                                  <UserGuideMarkdown>{sub.content}</UserGuideMarkdown>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}
              </section>
            );
          })}
        </div>
      </UserGuideBody>
    </UserGuideContainer>
  );
};

export default UserGuideView;
