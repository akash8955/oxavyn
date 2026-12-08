"use client";
import { useState, useEffect, useLayoutEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import "./Navbar.css";
import { navLinks } from "./navData";

const DEFAULT_PAGE_VISIBILITY = {
  showSaasDevelopment: true,
  showBusinessProcessAutomation: true,
  showFoodBeverage: true,
  showHelpCenter: true,
};

export default function Navbar({
  initialShowStudentSections = true,
  initialPageVisibility = DEFAULT_PAGE_VISIBILITY,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileSubDropdown, setMobileSubDropdown] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobileSubDropdown(null);
  }, [pathname]);

  // Instantly scroll to top before the browser paints the new route 
  // to prevent a flash of the footer when navigating from a scrolled position
  const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
  useIsomorphicLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const [showStudentSections, setShowStudentSections] = useState(initialShowStudentSections);
  const [pageVisibility, setPageVisibility] = useState({
    ...DEFAULT_PAGE_VISIBILITY,
    ...(initialPageVisibility || {}),
  });

  useEffect(() => {
    setShowStudentSections(initialShowStudentSections);
  }, [initialShowStudentSections]);

  useEffect(() => {
    setPageVisibility({
      ...DEFAULT_PAGE_VISIBILITY,
      ...(initialPageVisibility || {}),
    });
  }, [initialPageVisibility]);

  useEffect(() => {
    let isMounted = true;
    const syncVisibility = async () => {
      try {
        const res = await fetch('/api/settings', { cache: 'no-store' });
        if (!res.ok || !isMounted) return;
        const data = await res.json();
        if (!data.settings || !isMounted) return;
        const nextVis = {};
        data.settings.forEach((setting) => {
          if (setting.key === 'showStudentSections' && setting.value !== undefined) {
            setShowStudentSections(setting.value !== false);
          }
          if (setting.key in DEFAULT_PAGE_VISIBILITY && setting.value !== undefined) {
            nextVis[setting.key] = setting.value !== false;
          }
        });
        if (Object.keys(nextVis).length > 0) {
          setPageVisibility((prev) => ({ ...prev, ...nextVis }));
        }
      } catch (err) {
        console.error('Failed to sync navbar settings', err);
      }
    };
    syncVisibility();
    return () => {
      isMounted = false;
    };
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.nav-item') && !e.target.closest('.mobile-drawer')) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Transform links: hide disabled student sections and disabled service pages
  const processedNavLinks = navLinks.map(link => {
    if (link.name === "Students" && !showStudentSections) {
      return {
        name: "Students",
        href: "/students",
        isDropdown: false
      };
    }
    if (link.name === "Services" && link.rows) {
      return {
        ...link,
        rows: link.rows.map(row => ({
          ...row,
          columns: row.columns
            .map(col => ({
              ...col,
              items: col.items.filter(item => {
                if (item.href === '/services/saas-development' && !pageVisibility.showSaasDevelopment) return false;
                if (item.href === '/services/business-process-automation' && !pageVisibility.showBusinessProcessAutomation) return false;
                return true;
              })
            }))
            .filter(col => col.items.length > 0)
        }))
      };
    }
    return link;
  });

  return (
    <>
      <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          {/* Logo */}
          <div className="nav-logo">
            <Link href="/home" className="nav-logo-link">
              <Image 
                src="/images/logo1.png" 
                alt="Oxavyn Logo" 
                width={135} 
                height={45} 
                priority={true} 
                style={{ objectFit: 'contain' }} 
                unoptimized={true} 
                className="nav-logo-img desktop-logo" 
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="nav-links desktop-only">
            {processedNavLinks.map((link, idx) => (
              <div 
                key={idx} 
                className={`nav-item ${link.megaMenuType === 'full' ? 'mega-full-parent' : ''}`}
                onMouseEnter={() => {
                  if (activeDropdown && activeDropdown !== link.name) {
                    setActiveDropdown(null);
                  }
                }}
              >
                {link.isDropdown ? (
                  <span 
                    className={`nav-link ${activeDropdown === link.name ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setActiveDropdown(activeDropdown === link.name ? null : link.name);
                    }}
                  >
                    {link.name}
                    <svg className="chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </span>
                ) : (
                  <Link href={link.href} className="nav-link">
                    {link.name}
                  </Link>
                )}

                {/* Mega Menu Dropdown */}
                {link.isDropdown && activeDropdown === link.name && (
                  <div className={`mega-menu animate-fade-in ${link.megaMenuType === 'full' ? 'mega-menu-full' : ''}`}>
                    {link.megaMenuType === 'full' ? (
                      <div className="mega-menu-rows">
                        {link.rows.map((row) => (
                          <div key={row.id} className="mega-row">
                            {row.columns.map((col, cIdx) => (
                              <div key={cIdx} className="mega-col">
                                <h5 className="mega-col-title">{col.title}</h5>
                                <div className="mega-col-items">
                                  {col.items.map((item, i) => (
                                    <Link href={item.href || "/services"} key={i} className="mega-menu-item">
                                      <div className="mega-icon">{item.icon}</div>
                                      <div className="mega-text">
                                        <h4>{item.title}</h4>
                                        <p>{item.desc}</p>
                                      </div>
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="mega-menu-grid">
                        {link.items.map((item, i) => (
                          <Link href={item.href || "/services"} key={i} className="mega-menu-item">
                            <div className="mega-icon">{item.icon}</div>
                            <div className="mega-text">
                              <h4>{item.title}</h4>
                              <p>{item.desc}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <div className="mobile-only">
            <button 
              className="hamburger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div className={`mobile-drawer-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)}></div>
      
      {/* Mobile Drawer (Slide from Left) */}
      <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <Link href="/home" className="nav-logo-link" onClick={() => setIsMobileMenuOpen(false)}>
            <Image 
              src="/images/logo1.png" 
              alt="Oxavyn Logo" 
              width={105} 
              height={35} 
              priority={true} 
              style={{ objectFit: 'contain' }} 
              unoptimized={true} 
              className="nav-logo-img mobile-logo" 
            />
          </Link>
          <button className="close-btn" onClick={() => setIsMobileMenuOpen(false)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        
        <div className="drawer-content">
          {processedNavLinks.map((link, idx) => (
            <div key={idx} className="drawer-item">
              {link.isDropdown ? (
                <>
                  <button 
                    className="drawer-link dropdown-toggle"
                    onClick={() => setActiveDropdown(activeDropdown === link.name ? null : link.name)}
                  >
                    {link.name}
                    <svg className={`chevron ${activeDropdown === link.name ? 'rotated' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>
                  <div className={`drawer-dropdown ${activeDropdown === link.name ? 'open' : ''}`}>
                    <div className="drawer-dropdown-inner">
                      {link.megaMenuType === 'full' ? (
                        <div className="drawer-full-menu">
                        {link.rows.map((row, rIdx) => (
                          row.columns.map((col, cIdx) => (
                            <div key={cIdx} className="drawer-col-group">
                              <button 
                                className="drawer-col-title-btn"
                                onClick={() => setMobileSubDropdown(mobileSubDropdown === col.title ? null : col.title)}
                              >
                                {col.title}
                                <svg 
                                  className={`chevron ${mobileSubDropdown === col.title ? 'active' : ''}`}
                                  width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                >
                                  <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                              </button>
                              <div className={`drawer-dropdown ${mobileSubDropdown === col.title ? 'open' : ''}`}>
                                <div className="drawer-dropdown-inner">
                                  {col.items.map((item, i) => (
                                    <Link href={item.href || "/services"} key={i} className="drawer-dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>
                                      {item.title}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))
                        ))}
                      </div>
                    ) : (
                      link.items.map((item, i) => (
                        <Link href={item.href || "/services"} key={i} className="drawer-dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>
                          {item.title}
                        </Link>
                      ))
                    )}
                    </div>
                  </div>
                </>
              ) : (
                <Link href={link.href} className="drawer-link" onClick={() => setIsMobileMenuOpen(false)}>
                  {link.name}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
