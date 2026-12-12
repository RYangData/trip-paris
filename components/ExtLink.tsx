import type { ReactNode } from "react";
import { Icon } from "./Icon";

// An outbound link: opens in a new tab, never hands over window.opener.
export function ExtLink({
  href,
  children,
  className = "link",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <Icon name="out" size={14} />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
