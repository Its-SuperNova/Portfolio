import React from 'react'

const LINK_PATTERN = /(https?:\/\/[^\s<>()*]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;
const TRAILING_PUNCTUATION = /[.,!?;:]+$/;
const BOLD_PATTERN = /\*\*([^*\n]+)\*\*/g;

function renderLinks(text, keyPrefix) {
  return text.split(LINK_PATTERN).map((part, index) => {
    if (index % 2 === 0) return part;

    const trailing = part.match(TRAILING_PUNCTUATION)?.[0] ?? "";
    const value = trailing ? part.slice(0, -trailing.length) : part;
    const isEmail = !value.startsWith("http");

    return (
      <React.Fragment key={`${keyPrefix}-${index}`}>
        <a
          href={isEmail ? `mailto:${value}` : value}
          target={isEmail ? undefined : "_blank"}
          rel={isEmail ? undefined : "noopener noreferrer"}
        >
          {value}
        </a>
        {trailing}
      </React.Fragment>
    );
  });
}

// Renders plain model text as React nodes: **bold** spans, URLs and email addresses become links.
export default function MessageText({ text }) {
  return text.split(BOLD_PATTERN).map((part, index) => {
    if (index % 2 === 0) return <React.Fragment key={index}>{renderLinks(part, index)}</React.Fragment>;
    return <strong key={index}>{renderLinks(part, index)}</strong>;
  });
}
