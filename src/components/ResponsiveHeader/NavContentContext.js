import React, {
  createContext, useContext, useEffect, useState, useMemo,
} from 'react';
import axios from 'axios';
import env from '../../utils/env';
import parseNavMarkdown from '../../bento/parseNavMarkdown';

const NAV_URL = `${env.REACT_APP_STATIC_CONTENT_URL}/navData.md`;
const PARTICIPANT_INDEX_URL = 'https://ccdi.cancer.gov/ccdi-participant-index';
const USER_GUIDE_URL = '/user-guide';

function normalizeNavLinks(items) {
  if (!Array.isArray(items)) {
    return items;
  }
  return items.map((item) => {
    if (!item || typeof item !== 'object') {
      return item;
    }
    const next = { ...item };
    const label = String(next.name || '');
    const link = String(next.link || '');
    if (/participant index/i.test(label) || /ccdi-participant-index/i.test(link)) {
      next.link = PARTICIPANT_INDEX_URL;
    } else if (/^\/user-guide\.pdf$/i.test(link.trim())) {
      next.link = USER_GUIDE_URL;
    }
    if (Array.isArray(next.children)) {
      next.children = normalizeNavLinks(next.children);
    }
    return next;
  });
}

const emptyNav = {
  navMobileList: [],
  navbarSublists: {
    Resources: [],
    About: [],
  },
};

const NavContentContext = createContext(emptyNav);

export function NavContentProvider({ children }) {
  const [navMobileList, setNavMobileList] = useState(emptyNav.navMobileList);
  const [navbarSublists, setNavbarSublists] = useState(emptyNav.navbarSublists);

  useEffect(() => {
    let cancelled = false;
    const fetchNav = async () => {
      try {
        const fileUrl = `${NAV_URL}?ts=${new Date().getTime()}`;
        const result = await axios.get(fileUrl);
        const parsed = parseNavMarkdown(result.data);
        if (cancelled) {
          return;
        }
        if (parsed) {
          setNavMobileList(normalizeNavLinks(parsed.navMobileList));
          setNavbarSublists({
            Resources: normalizeNavLinks(parsed.navbarSublists.Resources || []),
            About: normalizeNavLinks(parsed.navbarSublists.About || []),
          });
        } else {
          setNavMobileList(emptyNav.navMobileList);
          setNavbarSublists(emptyNav.navbarSublists);
        }
      } catch (_error) {
        if (!cancelled) {
          setNavMobileList(emptyNav.navMobileList);
          setNavbarSublists(emptyNav.navbarSublists);
        }
      }
    };
    fetchNav();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => ({
    navMobileList,
    navbarSublists,
  }), [navMobileList, navbarSublists]);

  return (
    <NavContentContext.Provider value={value}>
      {children}
    </NavContentContext.Provider>
  );
}

export function useNavContent() {
  return useContext(NavContentContext);
}

export default NavContentContext;
