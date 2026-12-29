'use client';

import React, { useState, useRef, useEffect, useCallback, type CSSProperties, type ReactNode } from 'react';
import { gsap } from '@/lib/gsap';
import { useTranslation } from 'react-i18next';

import './BubbleMenu.css';

export interface BubbleMenuItemHoverStyles {
  bgColor?: string;
  textColor?: string;
}

export interface BubbleMenuItem {
  label: string;
  href: string;
  ariaLabel?: string;
  rotation?: number;
  hoverStyles?: BubbleMenuItemHoverStyles;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  active?: boolean;
}

export interface BubbleMenuProps {
  logo?: ReactNode | string;
  onMenuClick?: (open: boolean) => void;
  className?: string;
  style?: CSSProperties;
  menuAriaLabel?: string;
  menuBg?: string;
  menuContentColor?: string;
  useFixedPosition?: boolean;
  items?: BubbleMenuItem[];
  animationEase?: string;
  animationDuration?: number;
  staggerDelay?: number;
  rightControls?: ReactNode;
  footer?: ReactNode;
  desktopOnly?: boolean;
  onLogoClick?: () => void;
}

const DEFAULT_ITEMS: BubbleMenuItem[] = [
  {
    label: 'home',
    href: '#',
    ariaLabel: 'Home',
    rotation: -4,
    hoverStyles: { bgColor: '#a8d946', textColor: '#0a0a0a' }
  },
  {
    label: 'about',
    href: '#',
    ariaLabel: 'About',
    rotation: 4,
    hoverStyles: { bgColor: '#a8d946', textColor: '#0a0a0a' }
  },
  {
    label: 'projects',
    href: '#',
    ariaLabel: 'Projects',
    rotation: 4,
    hoverStyles: { bgColor: '#a8d946', textColor: '#0a0a0a' }
  },
  {
    label: 'contact',
    href: '#',
    ariaLabel: 'Contact',
    rotation: -4,
    hoverStyles: { bgColor: '#a8d946', textColor: '#0a0a0a' }
  }
];

export default function BubbleMenu({
  logo,
  onMenuClick,
  className,
  style,
  menuAriaLabel = 'Toggle menu',
  menuBg = '#fff',
  menuContentColor = '#111',
  useFixedPosition = false,
  items,
  animationEase = 'back.out(1.5)',
  animationDuration = 0.5,
  staggerDelay = 0.12,
  rightControls,
  footer,
  desktopOnly = false,
  onLogoClick
}: BubbleMenuProps) {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const bubblesRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const isOpenRef = useRef(isMenuOpen);
  isOpenRef.current = isMenuOpen;

  const menuItems = items?.length ? items : DEFAULT_ITEMS;
  const menuItemsRef = useRef(menuItems);
  menuItemsRef.current = menuItems;
  const containerClassName = [
    'bubble-menu',
    useFixedPosition ? 'fixed' : 'absolute',
    desktopOnly ? 'hidden md:flex' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const handleToggle = useCallback(() => {
    setIsMenuOpen(prev => {
      const nextState = !prev;
      if (nextState) {
        setShowOverlay(true);
      } else {
        document.body.style.overflow = '';
      }
      onMenuClick?.(nextState);
      return nextState;
    });
  }, [onMenuClick]);

  const handleClose = useCallback(() => {
    document.body.style.overflow = '';
    setIsMenuOpen(false);
    onMenuClick?.(false);
  }, [onMenuClick]);

  // Keyboard navigation: Escape key closes menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, handleClose]);

  // Lock body scroll when overlay is active
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const bubbles = bubblesRef.current.filter((b): b is HTMLAnchorElement => Boolean(b));
    const labels = labelRefs.current.filter((l): l is HTMLSpanElement => Boolean(l));

    if (!overlay || !bubbles.length) return;

    if (isMenuOpen) {
      gsap.set(overlay, { display: 'flex' });
      gsap.killTweensOf([...bubbles, ...labels]);

      const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 900;
      bubbles.forEach((bubble, i) => {
        const item = menuItemsRef.current[i];
        const rot = isDesktop ? (item?.rotation ?? 0) : 0;
        gsap.set(bubble, { scale: 0, rotation: rot, transformOrigin: '50% 50%' });
      });
      gsap.set(labels, { y: 24, autoAlpha: 0 });

      bubbles.forEach((bubble, i) => {
        const delay = i * staggerDelay + gsap.utils.random(-0.05, 0.05);
        const tl = gsap.timeline({ delay });

        tl.to(bubble, {
          scale: 1,
          duration: animationDuration,
          ease: animationEase
        });
        if (labels[i]) {
          tl.to(
            labels[i],
            {
              y: 0,
              autoAlpha: 1,
              duration: animationDuration,
              ease: 'power3.out'
            },
            `-=${animationDuration * 0.9}`
          );
        }
      });
    } else if (showOverlay) {
      gsap.killTweensOf([...bubbles, ...labels]);
      gsap.to(labels, {
        y: 24,
        autoAlpha: 0,
        duration: 0.2,
        ease: 'power3.in'
      });
      gsap.to(bubbles, {
        scale: 0,
        duration: 0.2,
        ease: 'power3.in',
        onComplete: () => {
          if (isOpenRef.current) return;
          gsap.set(overlay, { display: 'none' });
          setShowOverlay(false);
        }
      });
    }
  }, [isMenuOpen, showOverlay, animationEase, animationDuration, staggerDelay]);

  useEffect(() => {
    const handleResize = () => {
      if (isMenuOpen) {
        const bubbles = bubblesRef.current.filter((b): b is HTMLAnchorElement => Boolean(b));
        const isDesktop = window.innerWidth >= 900;

        bubbles.forEach((bubble, i) => {
          const item = menuItems[i];
          if (bubble && item) {
            const rotation = isDesktop ? (item.rotation ?? 0) : 0;
            gsap.set(bubble, { rotation });
          }
        });
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen, menuItems]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (
      target === overlayRef.current ||
      target?.classList?.contains('pill-list')
    ) {
      handleClose();
    }
  };

  return (
    <>
      <nav className={containerClassName} style={style} aria-label={t("a11y.main_nav", "Main navigation")}>
        {onLogoClick ? (
          <button
            type="button"
            className="bubble logo-bubble"
            aria-label={t("a11y.go_home", "Go to homepage")}
            onClick={() => {
              handleClose();
              onLogoClick();
            }}
            style={{ color: menuContentColor }}
          >
            <span className="logo-content">
              {typeof logo === 'string' ? <img src={logo} alt={t("a11y.logo", "Logo")} className="bubble-logo" /> : logo}
            </span>
          </button>
        ) : (
          <div className="bubble logo-bubble" aria-label={t("a11y.logo", "Logo")} style={{ color: menuContentColor }}>
            <span className="logo-content">
              {typeof logo === 'string' ? <img src={logo} alt={t("a11y.logo", "Logo")} className="bubble-logo" /> : logo}
            </span>
          </div>
        )}

        <div className="flex items-center gap-1.5 sm:gap-2.5 pointer-events-auto">
          {rightControls}

          <button
            type="button"
            className={`bubble toggle-bubble menu-btn ${isMenuOpen ? 'open' : ''}`}
            onClick={handleToggle}
            aria-label={menuAriaLabel}
            aria-pressed={isMenuOpen}
            style={{ color: menuContentColor }}
          >
            <span className="menu-line" style={{ background: menuContentColor }} />
            <span className="menu-line short" style={{ background: menuContentColor }} />
          </button>
        </div>
      </nav>

      {showOverlay && (
        <div
          ref={overlayRef}
          onClick={handleBackdropClick}
          className={`bubble-menu-items ${useFixedPosition ? 'fixed' : 'absolute'} ${
            desktopOnly ? 'hidden md:flex' : ''
          }`}
          aria-hidden={!isMenuOpen}
        >
          <ul
            className="pill-list"
            data-count={menuItems.length}
            role="menu"
            aria-label={t("a11y.menu_links", "Menu links")}
          >
            {menuItems.map((item, idx) => (
              <li key={idx} role="none" className="pill-col">
                <a
                  role="menuitem"
                  href={item.href}
                  onClick={e => {
                    handleClose();
                    item.onClick?.(e);
                  }}
                  aria-label={item.ariaLabel || item.label}
                  aria-current={item.active ? "true" : undefined}
                  className={`pill-link${item.active ? " is-active" : ""}`}
                  style={
                    {
                      '--item-rot': `${item.rotation ?? 0}deg`,
                      '--pill-bg': menuBg,
                      '--pill-color': menuContentColor,
                      '--hover-bg': item.hoverStyles?.bgColor || '#a8d946',
                      '--hover-color': item.hoverStyles?.textColor || '#0a0a0a'
                    } as CSSProperties
                  }
                  ref={el => {
                    if (el) bubblesRef.current[idx] = el;
                  }}
                >
                  <span
                    className="pill-label"
                    ref={el => {
                      if (el) labelRefs.current[idx] = el;
                    }}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {footer && <div className="bubble-menu-footer">{footer}</div>}
        </div>
      )}
    </>
  );
}
