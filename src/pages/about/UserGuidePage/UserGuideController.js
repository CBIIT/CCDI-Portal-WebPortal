import React, { useState, useEffect } from 'react';
import axios from 'axios';
import env from '../../../utils/env';
import parseUserGuideMarkdown from './parseUserGuideMarkdown';
import UserGuideView from './UserGuideView';

const USER_GUIDE_MD_URL = `${env.REACT_APP_STATIC_CONTENT_URL}/userGuideData.md`;

const UserGuideController = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      let resultData = parseUserGuideMarkdown('');
      try {
        const fileUrl = `${USER_GUIDE_MD_URL}?ts=${new Date().getTime()}`;
        const result = await axios.get(fileUrl);
        resultData = parseUserGuideMarkdown(result.data);
      } catch (_error) {
        /* keep empty fallback so page still mounts */
      }
      if (!cancelled) {
        setData(resultData);
      }
    };
    fetchData();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!data) {
    return <div />;
  }

  return <UserGuideView data={data} />;
};

export default UserGuideController;
