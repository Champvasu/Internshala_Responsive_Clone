import { useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Heart,
  Bell,
  Menu,
  X,
  GraduationCap,
  LogIn,
} from 'lucide-react';
import { useFilterStore } from '../../store/filterStore';
import { useBookmarks } from '../../hooks/useBookmarks';
import { useInternships } from '../../hooks/useInternships';
import { useFilteredInternships } from '../../hooks/useFilteredInternships';

const NAV_LINKS = [
  { label: 'Internships', href: '/internships' },
  { label: 'Jobs', href: '#' },
  { label: 'Courses', href: '#' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { search, setSearch, savedOnly, toggleSavedOnly } = useFilterStore();
  const { count: bookmarkCount } = useBookmarks();

  const { data: allInternships = [] } = useInternships();
  const filteredInternships = useFilteredInternships(allInternships);
  const resultCount = filteredInternships.length;

  const [inputValue, setInputValue] = useState(search);

  useEffect(() => {
    setInputValue(search);
  }, [search]);

  const handleChange = useCallback(
    (e) => {
      setInputValue(e.target.value);
      setSearch(e.target.value);
    },
    [setSearch]
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') {
        setInputValue('');
        setSearch('');
        e.currentTarget.blur();
      }
    },
    [setSearch]
  );

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/95 border-b border-gray-100 shadow-sm transition-all duration-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px] gap-5 sm:gap-6 md:gap-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 group select-none shrink-0"
            aria-label="Internshala Home"
          >
            <div className="w-9 h-9 rounded-xl bg-brand-blue flex items-center justify-center shadow-[0_4px_12px_rgba(0,107,255,0.25)] transition-transform duration-200 group-hover:scale-105">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-[19px] text-gray-900 tracking-tight transition-colors group-hover:text-brand-blue">
              intern<span className="text-brand-blue">shala</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-gray-600
                           hover:text-brand-blue hover:bg-gray-50 transition-all duration-150"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center flex-1 min-w-[180px] max-w-[320px] lg:max-w-md">
            <div className="relative w-full flex items-center">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10 pointer-events-none"
              />
              <input
                id="navbar-search"
                type="text"
                placeholder="Search internships..."
                value={inputValue}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                style={{ paddingLeft: '48px' }}
                className="w-full pr-24 h-11 text-sm border border-gray-200 rounded-full
                           focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue
                           bg-gray-50 placeholder-gray-400 transition-all duration-200 focus:bg-white text-gray-800"
                aria-label="Search internships"
              />
              {inputValue && (
                <button
                  type="button"
                  onClick={() => {
                    setInputValue('');
                    setSearch('');
                  }}
                  className="absolute right-14 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1 cursor-pointer flex items-center justify-center rounded-full hover:bg-gray-100"
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
              {resultCount != null && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-extrabold text-brand-blue bg-blue-50 px-2 py-0.5 rounded-full pointer-events-none select-none border border-blue-100 flex items-center justify-center min-w-[22px] h-[22px]">
                  {resultCount}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 md:gap-5 shrink-0">
            <button
              type="button"
              onClick={toggleSavedOnly}
              className={`relative p-2.5 rounded-full transition-all duration-200 cursor-pointer border ${savedOnly
                ? 'bg-rose-50 border-rose-100 text-rose-500 shadow-[0_2px_8px_rgba(244,63,94,0.15)]'
                : 'border-transparent text-gray-500 hover:text-rose-500 hover:bg-gray-50'
                }`}
              aria-label={`${bookmarkCount} saved internships`}
            >
              <Heart
                size={20}
                className={`transition-transform duration-200 hover:scale-110 ${savedOnly ? 'fill-rose-500 text-rose-500' : ''
                  }`}
              />
              {bookmarkCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-rose-500 
                                 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                  {bookmarkCount}
                </span>
              )}
            </button>

            <button
              type="button"
              className="relative p-2.5 rounded-full text-gray-500 hover:text-brand-blue hover:bg-gray-50 border border-transparent transition-all duration-200 cursor-pointer group"
              aria-label="View notifications"
            >
              <Bell size={20} className="transition-transform duration-200 group-hover:rotate-12" />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white ring-2 ring-rose-500/30 animate-pulse" />
            </button>

            <div className="hidden sm:block w-px  h-6 bg-gray-200 self-center mx-1" />

            <button
              type="button"
              className="hidden sm:inline-flex items-center justify-center gap-2 h-11 px-7 min-w-[80px] text-sm font-bold text-white
                         bg-gradient-to-r from-brand-blue to-brand-blue-dark rounded-full
                         hover:scale-[1.03] active:scale-[0.98] hover:shadow-[0_6px_20px_rgba(0,107,255,0.3)]
                         transition-all duration-200 cursor-pointer select-none"
            >
              <LogIn size={16} />
              <span>Login</span>
            </button>

            <button
              type="button"
              className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-brand-blue active:scale-95 transition-all duration-150 cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-gray-100 bg-white shadow-xl px-5 py-4 space-y-4 max-h-[calc(100vh-68px)] overflow-y-auto"
          >
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search internships..."
                value={inputValue}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                style={{ paddingLeft: '44px' }}
                className="w-full pr-24 py-2.5 text-sm border border-gray-200 rounded-full
                           focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue bg-gray-50"
              />
              {inputValue && (
                <button
                  type="button"
                  onClick={() => {
                    setInputValue('');
                    setSearch('');
                  }}
                  className="absolute right-16 top-1/2 -translate-y-1/2 text-gray-400 p-1 hover:text-gray-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              {resultCount != null && (
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-brand-blue bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                  {resultCount}
                </span>
              )}
            </div>

            <div className="space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-700
                             hover:bg-gray-50 hover:text-brand-blue transition-all duration-150"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{link.label}</span>
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              ))}
            </div>

            <div className="h-px bg-gray-100" />

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  toggleSavedOnly();
                  setMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-150 cursor-pointer ${savedOnly
                  ? 'bg-rose-50 border-rose-100 text-rose-600 shadow-sm'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
              >
                <div className="flex items-center gap-2">
                  <Heart
                    className={`w-4 h-4 ${savedOnly ? 'fill-rose-500 text-rose-500' : 'text-gray-500'
                      }`}
                  />
                  <span>Saved Internships Only</span>
                </div>
                <span
                  className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full border ${savedOnly
                    ? 'bg-rose-500 text-white border-white'
                    : 'bg-gray-100 text-gray-500 border-gray-200'
                    }`}
                >
                  {bookmarkCount}
                </span>
              </button>

              <button
                type="button"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-center border border-brand-blue text-brand-blue hover:bg-blue-50 transition-all duration-150 cursor-pointer"
                onClick={() => setMenuOpen(false)}
              >
                Register
              </button>

              <button
                type="button"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-center text-white bg-brand-blue hover:bg-brand-blue-dark shadow-md hover:shadow-lg transition-all duration-150 cursor-pointer"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}