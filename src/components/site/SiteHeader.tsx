import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "@/assets/yesp-footer-logo.png";
import yespOneLogo from "@/assets/yesp-one-logo.png";
import { bookingUrl } from "@/lib/links";
import { Menu, X, ArrowRight, Sparkles, UserCircle, LayoutDashboard, LogIn } from "lucide-react";
import { SiteInlineSearch } from "./SiteInlineSearch";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  const isSapActive = pathname.startsWith("/sap-") || pathname.includes("/industries/sap-");
  const isUrpassActive =
    pathname === "/urpass" ||
    pathname.startsWith("/urpass/") ||
    pathname.includes("event-") ||
    pathname.includes("conference-") ||
    pathname.includes("exhibition-") ||
    pathname.includes("college-event") ||
    pathname.includes("university-event") ||
    pathname.includes("qr-code-event") ||
    pathname.includes("multi-gate") ||
    pathname.includes("white-label-event") ||
    pathname.includes("large-scale-event") ||
    pathname.includes("corporate-event");
  const headerCta = isUrpassActive
    ? "Talk to Event Technology Team"
    : isSapActive
      ? "Talk to SAP Team"
      : "Book a Call";

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src={logo}
            alt="Yesp Corporation logo"
            className="h-9 w-9 object-contain sm:h-10 sm:w-10"
          />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-normal text-foreground sm:text-xl">
              Yesp
            </span>
            <span className="hidden text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted-foreground min-[380px]:block">
              Corporation
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 text-xs font-semibold text-muted-foreground lg:flex">
          <a
            href="https://one.yespstudio.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center transition-transform hover:scale-105 active:scale-95"
            title="Yesp One Platform"
          >
            <img
              src={yespOneLogo}
              alt="Yesp One Logo"
              className="h-8 sm:h-9 w-auto object-contain drop-shadow-sm"
            />
          </a>
          <a href="/#solutions" className="transition-colors hover:text-foreground">
            Solutions
          </a>
          <Link
            to="/sap-consulting-india/"
            className={`transition-colors hover:text-foreground ${
              isSapActive ? "text-foreground font-bold" : ""
            }`}
          >
            SAP
          </Link>
          <a href="/#process" className="transition-colors hover:text-foreground">
            Process
          </a>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `transition-colors hover:text-foreground ${isActive ? "text-foreground font-bold" : ""}`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/case-studies"
            className={({ isActive }) =>
              `transition-colors hover:text-foreground ${isActive ? "text-foreground font-bold" : ""}`
            }
          >
            Client Work
          </NavLink>
          <NavLink
            to="/careers"
            className={({ isActive }) =>
              `transition-colors hover:text-foreground ${isActive ? "text-foreground font-bold" : ""}`
            }
          >
            Careers
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `transition-colors hover:text-foreground ${isActive ? "text-foreground font-bold" : ""}`
            }
          >
            Contact
          </NavLink>
        </nav>

        {/* Inline Search, CTA Button & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Clean Inline Search Bar */}
          <SiteInlineSearch />

          {/* Enterprise CTA */}
          <a
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded-full bg-brand px-3 py-1.5 text-[0.72rem] font-bold text-primary-foreground shadow-elevated transition-transform hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-xs"
          >
            {headerCta}
          </a>

          {/* Profile Icon with Dropdown */}
          <div ref={profileRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setProfileOpen(!profileOpen)}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all focus:outline-none ${
                profileOpen
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-secondary/80 text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
              aria-label="Account"
            >
              <UserCircle className="h-5 w-5" />
            </button>

            {/* Dropdown */}
            {profileOpen && (
              <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-52 rounded-2xl border border-border bg-background/95 backdrop-blur-md shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-3 border-b border-border/60">
                  <p className="text-xs font-semibold text-foreground">Yesp Accounts</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">Manage your identity</p>
                </div>
                <div className="py-1.5">
                  <a
                    href="https://accounts.yesp.space/console"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-foreground hover:bg-secondary transition-colors"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5 text-muted-foreground" />
                    My Account
                  </a>
                  <a
                    href="https://auth.yesp.space/auth/login"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-foreground hover:bg-secondary transition-colors"
                  >
                    <LogIn className="h-3.5 w-3.5 text-muted-foreground" />
                    Sign in
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all md:hidden shrink-0 shadow-sm focus:outline-none ${
              mobileMenuOpen
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-secondary/80 text-foreground hover:bg-secondary hover:border-primary/40"
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="border-b border-border/80 bg-background/95 backdrop-blur-lg md:hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="mx-auto max-w-6xl px-6 py-6 flex flex-col gap-4 text-sm font-semibold text-foreground">
            <a
              href="https://one.yespstudio.com/"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-border/40 pb-3 text-primary font-bold hover:opacity-80"
            >
              <img
                src={yespOneLogo}
                alt="Yesp One Platform"
                className="h-7 w-auto object-contain"
              />
              <ArrowRight className="h-4 w-4 opacity-50" />
            </a>
            <a
              href="/#solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-border/40 pb-3 hover:text-primary"
            >
              <span>Solutions & Capabilities</span>
              <ArrowRight className="h-4 w-4 opacity-50" />
            </a>
            <Link
              to="/sap-consulting-india/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-border/40 pb-3 hover:text-primary"
            >
              <span>SAP Consulting & Integration</span>
              <ArrowRight className="h-4 w-4 opacity-50" />
            </Link>
            <a
              href="/#process"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-border/40 pb-3 hover:text-primary"
            >
              <span>How We Work</span>
              <ArrowRight className="h-4 w-4 opacity-50" />
            </a>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-border/40 pb-3 hover:text-primary"
            >
              <span>About Yesp Corporation</span>
              <ArrowRight className="h-4 w-4 opacity-50" />
            </Link>
            <Link
              to="/founder"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-border/40 pb-3 hover:text-primary"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" /> Founder Profile
              </span>
              <ArrowRight className="h-4 w-4 opacity-50" />
            </Link>
            <Link
              to="/press"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-border/40 pb-3 hover:text-primary"
            >
              <span>Press Center</span>
              <ArrowRight className="h-4 w-4 opacity-50" />
            </Link>
            <Link
              to="/articles"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-border/40 pb-3 hover:text-primary"
            >
              <span>Executive Articles</span>
              <ArrowRight className="h-4 w-4 opacity-50" />
            </Link>
            <Link
              to="/case-studies"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-border/40 pb-3 hover:text-primary"
            >
              <span>Client Case Studies</span>
              <ArrowRight className="h-4 w-4 opacity-50" />
            </Link>
            <Link
              to="/careers"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-border/40 pb-3 hover:text-primary"
            >
              <span>Careers (Remote)</span>
              <ArrowRight className="h-4 w-4 opacity-50" />
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-border/40 pb-3 hover:text-primary"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4 opacity-50" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
