import React from "react";

const LINK_REGEX = /((?:https?:\/\/|www\.)[^\s<]+|[^\s<>]+@[^\s<>]+\.[^\s<>]+)/g;

function linkifyString(text: string, keyPrefix: string): React.ReactNode {
  const parts = text.split(LINK_REGEX);
  return parts.map((part, i) => {
    if (i % 2 === 0) return part;
    const trailingMatch = part.match(/[.,!?;:)\]]+$/);
    const trailing = trailingMatch ? trailingMatch[0] : "";
    const link = trailing ? part.slice(0, -trailing.length) : part;
    const href = /^[^\s<>]+@/.test(link)
      ? `mailto:${link}`
      : link.startsWith("http") ? link : `https://${link}`;
    return (
      <React.Fragment key={`${keyPrefix}-${i}`}>
        <a className="underline" target="_blank" rel="noopener noreferrer" href={href}>
          {link}
        </a>
        {trailing}
      </React.Fragment>
    );
  });
}

function linkifyChildren(children: React.ReactNode, keyPrefix: string): React.ReactNode {
  return React.Children.map(children, (child, index) => {
    if (typeof child === "string") {
      return linkifyString(child, `${keyPrefix}-${index}`);
    }
    if (React.isValidElement(child)) {
      const childProps = child.props as { children?: React.ReactNode };
      if (childProps.children !== undefined) {
        return React.cloneElement(
          child as React.ReactElement<{ children?: React.ReactNode }>,
          undefined,
          linkifyChildren(childProps.children, `${keyPrefix}-${index}`)
        );
      }
    }
    return child;
  });
}

export default function Linkify({ children }: { children: React.ReactNode }) {
  return <>{linkifyChildren(children, "linkify")}</>;
}
