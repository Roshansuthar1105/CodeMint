// src/components/Navbar.jsx
import { Link, useLocation } from "react-router-dom";
// eslint-disable-next-line
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import {
  FiHome,
  FiGrid,
  FiCode,
  FiLayers,
  FiStar,
  FiDroplet,
  FiInfo,
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
  FiGithub,
} from "react-icons/fi";
import SearchBar from "./SearchBar";

const Navbar = ({ darkMode, setDarkMode }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Home", icon: FiHome },
    { path: "/components", label: "Components", icon: FiGrid },
    { path: "/snippets", label: "Snippets", icon: FiCode },
    { path: "/templates", label: "Templates", icon: FiLayers },
    { path: "/effects", label: "Effects", icon: FiStar },
    { path: "/colors", label: "Colors", icon: FiDroplet },
    { path: "/contribute", label: "Contribute", icon: FiGithub },
    { path: "/about", label: "About", icon: FiInfo },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="bg-white dark:bg-slate-900 shadow-lg sticky top-0 z-50 transition-all duration-300 border-b border-gray-200 dark:border-slate-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link
              to="/"
              className="flex-shrink-0 flex items-center group mr-4"
              onClick={closeMobileMenu}
            >
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-200">
                🎨 CodeMint
              </span>
            </Link>

            <div className="hidden xl:flex items-center gap-1">
              <div className="w-64 mr-2">
                <SearchBar className="w-full" />
              </div>

              {navLinks.map((link) => {
                const IconComponent = link.icon;
                const isActive = location.pathname === link.path;
                const isAbout = link.label === "About";

                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    title={link.label}
                    className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
                      isActive
                        ? "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20"
                        : "text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-gray-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {!isAbout && <span>{link.label}</span>}

                    {isActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-gray-50 dark:hover:bg-slate-800"
                aria-label="Toggle dark mode"
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: darkMode ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {darkMode ? (
                    <FiSun className="w-4 h-4" />
                  ) : (
                    <FiMoon className="w-4 h-4" />
                  )}
                </motion.div>
              </button>
            </div>

            <div className="flex xl:hidden items-center gap-4">
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-all duration-200"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <FiX className="w-6 h-6" />
                ) : (
                  <FiMenu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 xl:hidden"
              onClick={closeMobileMenu}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-80 bg-white dark:bg-slate-900 shadow-2xl z-50 xl:hidden overflow-y-auto border-l border-gray-200 dark:border-slate-800"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-slate-800">
                <Link
                  to="/"
                  className="flex items-center space-x-2"
                  onClick={closeMobileMenu}
                >
                  <span className="text-xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                    🎨 CodeMint
                  </span>
                </Link>
                <button
                  onClick={closeMobileMenu}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors duration-200"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 border-b border-gray-200 dark:border-slate-800">
                <SearchBar mobile={true} />
              </div>

              <nav className="p-4">
                <ul className="space-y-2">
                  {navLinks.map((link) => {
                    const IconComponent = link.icon;
                    const isActive = location.pathname === link.path;

                    return (
                      <li key={link.path}>
                        <Link
                          to={link.path}
                          onClick={closeMobileMenu}
                          className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${
                            isActive
                              ? "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 shadow-sm"
                              : "text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-gray-50 dark:hover:bg-slate-800"
                          }`}
                        >
                          <IconComponent
                            className={`w-5 h-5 ${
                              isActive
                                ? "text-purple-600 dark:text-purple-400"
                                : ""
                            }`}
                          />
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="p-4 border-t border-gray-200 dark:border-slate-800">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-all duration-200"
                >
                  <span className="flex items-center space-x-3">
                    {darkMode ? (
                      <FiSun className="w-5 h-5" />
                    ) : (
                      <FiMoon className="w-5 h-5" />
                    )}
                    <span className="font-medium">
                      {darkMode ? "Light Mode" : "Dark Mode"}
                    </span>
                  </span>
                  <div
                    className={`w-12 h-6 flex items-center rounded-full p-1 transition-all duration-200 ${
                      darkMode
                        ? "bg-purple-600 justify-end"
                        : "bg-gray-300 justify-start"
                    }`}
                  >
                    <div className="w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-200" />
                  </div>
                </button>
              </div>

              <div className="p-6 border-t border-gray-200 dark:border-slate-800 mt-auto">
                <div className="text-center text-sm text-gray-500 dark:text-gray-400">
                  <p>Made with ❤️ by the Community</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
