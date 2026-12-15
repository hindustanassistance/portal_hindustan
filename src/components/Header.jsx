import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, UserRound, Menu, X, Search } from 'lucide-react';
import GlobalSearch from './GlobalSearch';

const navLinks = [
  { name: 'About', href: '/about-us' },
  { name: 'Services', href: '/services' },
  { name: 'Plans', href: '/plans' },
  { name: 'Blog', href: '/blog' },
  { name: 'News', href: '/news' },
  { name: 'Claims', href: '/claims' },
  { name: 'Support', href: '/contact' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Career', href: '/career' },
  { name: 'Calculator', href: '/rsa-calculator' },
  { name: 'Network', href: '/service-network' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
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
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-white shadow-lg'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 gap-4">
          <div className="flex items-center shrink-0">
            <Link to="/">
              <img src="/nav-logo.png" className="h-9 sm:h-10 w-auto" alt="Hindustan Roadside Assistance" />
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium text-sm whitespace-nowrap"
              >
                {item.name}
              </Link>
            ))}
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
                className="w-10 h-10 rounded-full border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600 flex items-center justify-center transition-colors"
              >
                <Search className="w-4 h-4 text-gray-600" />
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

          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website"
              className="p-2 rounded-full border border-gray-200 bg-gray-50 text-gray-700"
            >
              <Search className="w-5 h-5" />
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle Menu">
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-4 py-2 space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-gray-700 hover:text-blue-600"
              >
                {item.name}
              </Link>
            ))}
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
