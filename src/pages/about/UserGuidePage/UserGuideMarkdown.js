import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function isExternal(href) {
  if (!href) {
    return false;
  }
  return href.startsWith('http://') || href.startsWith('https://') || href.startsWith('//');
}

const UserGuideMarkdown = ({ children }) => {
  if (children === undefined || children === null || children === '') {
    return null;
  }

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ node: _a, children: linkChildren, href, ...rest }) => (
          <a
            {...rest}
            href={href}
            target={isExternal(href) ? '_blank' : undefined}
            rel="noopener noreferrer"
          >
            {linkChildren}
          </a>
        ),
        img: ({ node: _img, alt, ...rest }) => (
          <span className="userGuideImageContainer">
            <img {...rest} alt={alt || ''} />
          </span>
        ),
      }}
    >
      {String(children)}
    </ReactMarkdown>
  );
};

export default UserGuideMarkdown;
