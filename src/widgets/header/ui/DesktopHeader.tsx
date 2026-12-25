'use client';
import { useContext } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ScrollContext } from 'entities/scroll';
import { NAV_ITEMS } from '../constants/navItem';

export function DesktopHeader({ mode }: { mode?: string }) {
  const pathname = usePathname();
  const scrollContext = useContext(ScrollContext);
  const scrollToId = scrollContext?.scrollToId;
  const activeId = scrollContext?.activeId;

  const authBtnText = mode ? 'Dashboard' : 'Sign in';
  const authBtnHref = mode ? `/${mode}/home` : '/login';

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    if (pathname === '/' && href.includes('#')) {
      e.preventDefault();
      const targetId = href.split('#')[1];

      if (scrollToId) {
        scrollToId(targetId);
      }
    }
  };

  return (
    <nav className="text-title-2 text-fg-primary hidden flex-1 justify-end sm:flex">
      <ul className="flex items-center gap-16">
        {NAV_ITEMS.map((item) => {
          const itemId = item.href.split('#')[1];
          const isActive = itemId === undefined ? false : activeId === itemId;

          return (
            <li key={item.name}>
              <Link
                scroll={itemId === undefined}
                href={item.href}
                onClick={(e) => handleScroll(e, item.href)}
                className={`hover:text-brand-primary-light transition-colors ${isActive ? 'text-brand-primary-cta' : 'text-fg-primary'}`}
              >
                {item.name}
              </Link>
            </li>
          );
        })}
        <li>
          <Link
            href={authBtnHref}
            className="bg-surface-inverse text-fg-on-brand before:bg-surface-base relative flex items-center justify-center overflow-hidden rounded-full px-5 py-2 whitespace-nowrap shadow-[0_0_12px_var(--color-surface-inverse)] transition-transform before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:content-[''] hover:before:opacity-12 active:scale-95 active:before:opacity-24"
          >
            <span className="relative">{authBtnText}</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
