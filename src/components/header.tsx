"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type HeaderProps = {
  name: string;
  links: { slug: string; name: string }[];
};

export function Header({ name, links }: HeaderProps) {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label={`${name} — home`}>
        <span className="brand-mark" aria-hidden="true"><span /></span>
        <span>{name}<span className="brand-period">.</span></span>
      </Link>
      <nav aria-label="Main navigation">
        {links.map((link) => (
          <Link key={link.slug} href={`/${link.slug}`} aria-current={pathname === `/${link.slug}` ? "page" : undefined}>
            {link.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
