import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, UserRound, Menu, X, Search, ChevronDown } from 'lucide-react';
import GlobalSearch from './GlobalSearch';

const navLinks = [
  {
    name: 'About',
    href: '/about-us',
    children: [
      { name: 'About Us', href: '/about-us' },
      { name: 'Spotlights', href: '/spotlights' },
      { name: 'Career', href: '/career' },
    ],
  },
  {
    name: 'Services',
    href: '/services',
    children: [
      { name: 'All Services', href: '/services' },
      { name: 'Service Network', href: '/service-network' },
      { name: 'RSA Calculator', href: '/rsa-calculator' },
    ],
  },
  { name: 'Plans', href: '/plans' },
  { name: 'Gallery', href: '/gallery' },
  {
    name: 'Resources',
    href: '/blog',
    children: [
      { name: 'Blog', href: '/blog' },
      { name: 'News', href: '/news' },
      { name: 'Press Release', href: '/press-release' },
      { name: 'FAQ', href: '/faq' },
    ],
  },
  {
    name: 'Support',
    href: '/contact',
    children: [
      { name: 'Contact & Support', href: '/contact' },
      { name: 'Claims', href: '/claims' },
    ],
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-white shadow-lg'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3 sm:py-4 gap-2 sm:gap-4">
          <div className="flex items-center min-w-0 shrink">
            <Link to="/" className="block max-w-full">
              <img
                src="/nav-logo.png"
                className="h-7 sm:h-9 lg:h-10 w-auto object-contain"
                style={{ maxWidth: '175px' }}
                alt="Hindustan Roadside Assistance"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((item) =>
              item.children ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown((prev) => (prev === item.name ? null : item.name))}
                    className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors font-medium text-sm whitespace-nowrap py-1"
                  >
                    <span>{item.name}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        openDropdown === item.name ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>

                  {openDropdown === item.name && (
                    <div
                      className="absolute left-0 top-full pt-2 z-50"
                      style={{ minWidth: '200px' }}
                    >
                      <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            to={sub.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-primary font-medium transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-gray-700 hover:text-blue-600 transition-colors font-medium text-sm whitespace-nowrap"
                >
                  {item.name}
                </Link>
              )
            )}

            <Link
              to="/join-network"
              className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-800 transition-all whitespace-nowrap shrink-0"
            >
              Join Network
            </Link>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search website"
                title="Search (Ctrl+K)"
                className="h-10 px-4 rounded-full border border-gray-300 bg-gray-50 hover:bg-gray-100 text-gray-600 flex items-center gap-2.5 transition-colors"
                style={{ minWidth: '175px', justifyContent: 'space-between' }}
              >
                <span className="flex items-center gap-2 text-sm text-gray-500">
                  <Search className="w-4 h-4 text-gray-500 shrink-0" />
                  <span>Search...</span>
                </span>
                <span className="text-xs text-gray-400 border border-gray-200 bg-white px-1.5 py-0.5 rounded">
                  Ctrl+K
                </span>
              </button>
              <a href="tel:9512245678" aria-label="Call Support">
                <button className="bg-destructive text-white px-5 py-2 rounded-full hover:bg-red-700 transition-all transform hover:scale-105 flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </button>
              </a>
              <Link to="/my-account" aria-label="My Account">
                <button className="bg-destructive text-white px-5 py-2 rounded-full hover:bg-red-700 transition-all transform hover:scale-105 flex items-center justify-center">
                  <UserRound className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 shrink-0 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website"
              className="w-9 h-9 sm:w-auto sm:h-9 sm:px-3 rounded-full border border-gray-300 bg-gray-50 text-gray-700 flex items-center justify-center gap-1.5 text-xs font-medium shrink-0"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Search</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="w-9 h-9 rounded-lg border border-gray-200 bg-gray-50 text-gray-800 flex items-center justify-center shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((item) =>
              item.children ? (
                <div key={item.name} className="border-b border-gray-100 pb-1">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded((prev) => (prev === item.name ? null : item.name))}
                    className="w-full flex items-center justify-between py-2 text-gray-800 font-medium"
                  >
                    <span>{item.name}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileExpanded === item.name ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </button>
                  {mobileExpanded === item.name && (
                    <div className="pl-4 pb-2 space-y-1">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          to={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1.5 text-sm text-gray-600 hover:text-primary"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-gray-800 font-medium hover:text-blue-600 border-b border-gray-100"
                >
                  {item.name}
                </Link>
              )
            )}
            <Link
              to="/join-network"
              onClick={() => setMobileOpen(false)}
              className="block py-2 font-semibold text-primary hover:text-blue-700"
            >
              Join Network
            </Link>
            <Link
              to="/my-account"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-gray-700 hover:text-blue-600"
            >
              My Account
            </Link>
            <a href="tel:9512245678">
              <button className="w-full mt-2 bg-red-500 text-white py-2 rounded-lg">Call Now</button>
            </a>
          </div>
        </div>
      )}
      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </nav>
  );
}
