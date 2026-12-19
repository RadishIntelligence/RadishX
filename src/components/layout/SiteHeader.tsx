import { useEffect, useState } from "react";
import { Drawer, IconButton } from "@radishintelligence/radish-ui-react";

import type { ThemePreference } from "../../app/theme";
import { mainNavigation } from "../../data/navigation";
import { projects } from "../../data/projects";
import { ArrowUpRightIcon, MenuIcon } from "../ui/Icons";
import { RouteLink } from "../ui/RouteLink";
import { ThemeToggle } from "../ui/ThemeToggle";

type SiteHeaderProps = {
  currentHash: string;
  currentPath: string;
  themePreference: ThemePreference;
  onThemeChange: (next: ThemePreference) => void;
};

function isActive(currentPath: string, currentHash: string, href: string) {
  const path = href.split("#")[0];

  if (href === "/#collection") {
    return currentPath === "/" || currentHash === "#collection" || projects.some((project) => project.path === currentPath);
  }

  return path === currentPath;
}

export function SiteHeader({ currentHash, currentPath, themePreference, onThemeChange }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentHash, currentPath]);

  const renderLinks = (closeOnNavigate: boolean) =>
    mainNavigation.map((item) =>
      item.isExternal ? (
        <a
          key={item.label}
          className="site-header__link"
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="RadishX GitHub 仓库"
          onClick={() => closeOnNavigate && setMenuOpen(false)}
        >
          <span>{item.label}</span>
          <ArrowUpRightIcon size={14} />
        </a>
      ) : (
        <RouteLink
          key={item.label}
          className="site-header__link"
          to={item.href}
          aria-current={isActive(currentPath, currentHash, item.href) ? "page" : undefined}
          onClick={() => closeOnNavigate && setMenuOpen(false)}
        >
          {item.label}
        </RouteLink>
      ),
    );

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <RouteLink className="site-header__brand" to="/" aria-label="RadishX 首页">
          <img src="/favicon.ico" width="24" height="24" alt="" />
          <span>RadishX</span>
        </RouteLink>

        <div className="site-header__desktop">
          <nav className="site-header__nav" aria-label="主导航">
            {renderLinks(false)}
          </nav>
          <ThemeToggle preference={themePreference} onChange={onThemeChange} />
        </div>

        <div className="site-header__mobile">
          <IconButton
            size="sm"
            variant="ghost"
            label="打开导航菜单"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon size={18} />
          </IconButton>
        </div>
      </div>

      <Drawer
        open={menuOpen}
        onOpenChange={setMenuOpen}
        title="RadishX"
        description="导航与外观"
        closeLabel="关闭导航菜单"
        className="site-header__drawer"
      >
        <nav className="site-header__drawer-nav" aria-label="移动主导航">
          {renderLinks(true)}
        </nav>
        <div className="site-header__drawer-theme">
          <span>外观主题</span>
          <ThemeToggle preference={themePreference} onChange={onThemeChange} />
        </div>
      </Drawer>
    </header>
  );
}
