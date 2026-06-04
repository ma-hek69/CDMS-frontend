import { useState, useEffect, useRef } from 'react';
import {
  Menu, X, ChevronDown, Home, BarChart3, Building2, CheckCircle,
  FileText, PieChart, Settings, LogIn, LogOut
} from 'lucide-react';
import Logo from '../../assets/coop.jpg';
import { useAuth, useLogout } from '../../hooks/auth-hooks';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);

  // For profile dropdown
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);

  // Auth hooks
  const { isAuthenticated, user, isLoading } = useAuth();
  const { logout, isLoading: isLoggingOut } = useLogout();



// 👇 ADD THIS LINE 👇
const isSuperAdmin = isAuthenticated && user?.roles?.includes('SuperAdmin');

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMobile = () => {
    setIsOpen(!isOpen);
    setActiveDropdown(null);
  };

  const handleMouseEnter = (dropdown) => {
    if (!isMobile) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setActiveDropdown(dropdown);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      timeoutRef.current = setTimeout(() => {
        setActiveDropdown(null);
      }, 150);
    }
  };

  const toggleDropdown = (dropdown) => {
    if (isMobile) {
      setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
    }
  };

  const handleSignIn = () => {
    // Replace with your sign-in logic
    window.location.href = '/login';
  };

  const handleLogout = async () => {
    try {
      await logout();
      // Clear local storage
      localStorage.clear();
      // Optionally clear session storage as well
      
      // Close mobile menu and profile dropdown
      setIsOpen(false);
      setProfileMenuOpen(false);
      
      // Redirect to login or home page
      window.location.href = '/login';
    } catch (error) {
      console.error('Logout failed:', error);
      // You might want to show a toast notification here
    }
  };

  // const menuItems = [
  //   // {
  //   //   name: 'Home',
  //   //   href: '/',
  //   //   icon: Home,
  //   // },
  //   {
  //     name: 'Dashboard',
  //     href: '/dashboard',
  //     icon: BarChart3,
  //   },
  //   {
  //     name: 'Coops. Verify',
  //     href: '/cooperative-list',
  //     icon: Building2,
  //   },
  //   {
  //     name: 'Verify Detail',
  //     href: '/verify-detail',
  //     icon: CheckCircle,
  //   },
  //    {
  //     name: 'Analyzer',
  //     href: '/coops-analyzer',
  //     icon: CheckCircle,
  //   },
  //   {
  //     name: 'Reports',
  //     icon: FileText,
  //     dropdown: [
  //       { name: 'Summary Reports', href: '/reports/summary', icon: PieChart },
  //       { name: 'Detail Reports', href: '/reports/detail', icon: FileText },
  //     ]
  //   },
  //   {
  //     name: 'Setup',
  //     href: '/setup',
  //     icon: Settings,
  //   },
  // ];

  const menuItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: BarChart3,
  },
  ...(isSuperAdmin ? [
    {
      name: 'Coops. Verify',
      href: '/cooperative-list',
      icon: Building2,
    },
 
    {
    name: 'Setup',
    href: '/setup', // ✅ Fixed route to match App.js
    icon: Settings,
  }
  ] : []),
  {
    name: 'Analyzer',
    href: '/coops-analyzer',
    icon: CheckCircle,
  },
  {
    name: 'Reports',
    icon: FileText,
    dropdown: [
      { name: 'Summary Reports', href: '/reports/summary', icon: PieChart },
      { name: 'Detail Reports', href: '/reports/detail', icon: FileText },
    ]
  },
     {
      name: 'Verify Detail',
      href: '/verify-detail',
      icon: CheckCircle,
    },
  
];

  // Loading state
  if (isLoading) {
    return (
      <nav className="bg-[#022B69] shadow-2xl relative z-50">
        <div className="max-w-9xl mx-auto px-6 sm:px-4 lg:px-3">
          <div className="flex justify-between items-center h-28 sm:h-24">
            {/* Logo and Title */}
            <div className="flex-shrink-0 flex items-center">
              <div className="rounded-lg p-1.5 sm:p-2">
                <img src={Logo} alt='Logo' height={100} width={100} />
              </div>
              <div className="flex flex-col ml-2 sm:ml-3">
                <span className="text-lg sm:text-xl font-bold text-white tracking-wide">
                 Cooperative Data Management System
                </span>
                <span className="text-xs sm:text-sm text-white/80">
                 Kirtipur, Kathmandu, Nepal
                </span>
              </div>
            </div>
            {/* Loading spinner */}
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-[#022B69] shadow-2xl relative z-50">
      <div className="max-w-9xl mx-auto px-6 sm:px-4 lg:px-3">
        <div className="flex justify-between items-center h-28 sm:h-24">
          {/* Logo and Title */}
          <div className="flex-shrink-0 flex items-center">
            <div className="rounded-lg p-1.5 sm:p-2">
              <img src={Logo} alt='Logo' height={100} width={100} />
            </div>
            <div className="flex flex-col ml-2 sm:ml-3">
              <span className="text-lg sm:text-xl font-bold text-white tracking-wide">
              Cooperative Data Management System
              </span>
              <span className="text-xs sm:text-sm text-white/80">
               Kirtipur, Kathmandu, Nepal
              </span>
            </div>
          </div>

          {/* Conditional Content Based on Authentication */}
          {isAuthenticated ? (
            <>
              {/* Desktop Menu - Only show if authenticated */}
              <div className="hidden md:block">
                <div className="ml-2 flex items-baseline space-x-1">
                  {menuItems.map((item) => (
                    <div key={item.name} className="relative" ref={item.dropdown ? dropdownRef : null}>
                      {item.dropdown ? (
                        <div
                          className="relative"
                          onMouseEnter={() => handleMouseEnter(item.name)}
                          onMouseLeave={handleMouseLeave}
                        >
                          <button
                            onClick={() => toggleDropdown(item.name)}
                            className="group flex items-center px-3 lg:px-4 py-2 rounded-lg text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300 ease-in-out transform hover:scale-105"
                          >
                            {item.name}
                            <ChevronDown
                              className={`ml-1 h-4 w-4 transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-180' : ''}`}
                            />
                          </button>
                          {/* Desktop Dropdown Menu */}
                          {activeDropdown === item.name && (
                            <div className="absolute top-full left-0 mt-2 w-48 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl border border-white/20 overflow-hidden animate-in slide-in-from-top-2 duration-200 z-50">
                              {item.dropdown.map((dropdownItem) => (
                                <a
                                  key={dropdownItem.name}
                                  href={dropdownItem.href}
                                  className="group flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-800 transition-all duration-200 border-b border-gray-100 last:border-b-0"
                                >
                                  <dropdownItem.icon className="mr-3 h-4 w-4 text-gray-500 group-hover:text-blue-600" />
                                  {dropdownItem.name}
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <a
                          href={item.href}
                          className="group flex items-center px-3 lg:px-4 py-2 rounded-lg text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300 ease-in-out transform hover:scale-105"
                        >
                          <span className="hidden lg:inline">{item.name}</span>
                          <span className="lg:hidden">{item.name.length > 8 ? item.name.substring(0, 8) + '...' : item.name}</span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* User Profile & Mobile Menu Button - Only show if authenticated */}
              <div className="flex items-center space-x-2 sm:space-x-4">
                {/* User Avatar - Desktop */}
                <div className="hidden sm:block relative" ref={profileMenuRef}>
                  <button
                    onClick={() => setProfileMenuOpen((prev) => !prev)}
                    className="focus:outline-none"
                    aria-label="Open user menu"
                  >
                    <img
                      className="h-10 w-10 sm:h-12 sm:w-12 rounded-full ring-2 ring-white/30 hover:ring-white/50 transition-all duration-300"
                      src="https://avatars.githubusercontent.com/u/118177534?v=4?s=400"
                      alt="User avatar"
                    />
                    <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 sm:h-3.5 sm:w-3.5 bg-green-400 rounded-full border-2 border-white"></div>
                  </button>
                  {/* Profile Dropdown */}
                  {profileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 animate-in slide-in-from-top-2 duration-200">
                      <div className="px-4 py-4">
                        <div className="flex items-center">
                          <img
                            className="h-10 w-10 rounded-full ring-2 ring-blue-200"
                            src="https://avatars.githubusercontent.com/u/118177534?v=4?s=400"
                            alt="User avatar"
                          />
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {user?.name || 'Mahek Maharjan'}
                            </div>
                            <div className="text-xs text-gray-500">
                              {user?.email || 'MahekMhrzn@example.com'}
                            </div>
                          </div>
                        </div>
                        <div className="mt-4">
                          <button
                            className="w-full px-4 py-2 rounded-lg text-sm font-medium bg-[#022B69] text-white hover:bg-blue-800 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                          >
                            {isLoggingOut ? (
                              <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                Logging out...
                              </>
                            ) : (
                              <>
                                <LogOut className="mr-2 h-4 w-4" />
                                Logout
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile menu button */}
                <button
                  onClick={toggleMobile}
                  className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all duration-300"
                  aria-expanded={isOpen}
                  aria-label="Toggle navigation menu"
                >
                  {isOpen ? (
                    <X className="h-5 w-5 sm:h-6 sm:w-6" />
                  ) : (
                    <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                  )}
                </button>
              </div>
            </>
          ) : (
            /* Sign In Button - Only show if not authenticated */
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button
                onClick={handleSignIn}
                className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium text-white bg-[#022B69] transition-all duration-300 ease-in-out transform hover:scale-105 "
              >
                <LogIn className="mr-2 h-4 w-4" />
                Sign In
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu - Only show if authenticated */}
      {isAuthenticated && (
        <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen opacity-100 visible' : 'max-h-0 opacity-0 invisible overflow-hidden'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 bg-gradient-to-b from-blue-900/98 to-indigo-900/98 backdrop-blur-lg border-t border-white/10">
            {menuItems.map((item) => (
              <div key={item.name}>
                {item.dropdown ? (
                  <div>
                    <button
                      onClick={() => toggleDropdown(`mobile-${item.name}`)}
                      className="group w-full flex items-center px-3 py-3 rounded-lg text-base font-medium text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300"
                    >
                      <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                      <span className="flex-1 text-left">{item.name}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 flex-shrink-0 ${activeDropdown === `mobile-${item.name}` ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {/* Mobile Dropdown */}
                    {activeDropdown === `mobile-${item.name}` && (
                      <div className="pl-6 space-y-1 animate-in slide-in-from-left-2 duration-200">
                        {item.dropdown.map((dropdownItem) => (
                          <a
                            key={dropdownItem.name}
                            href={dropdownItem.href}
                            className="group flex items-center px-3 py-2 rounded-lg text-sm text-white/80 hover:text-white hover:bg-white/5 transition-all duration-200"
                            onClick={() => setIsOpen(false)}
                          >
                            <dropdownItem.icon className="mr-3 h-4 w-4 flex-shrink-0" />
                            {dropdownItem.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="group flex items-center px-3 py-3 rounded-lg text-base font-medium text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300"
                    onClick={() => setIsOpen(false)}
                  >
                    <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                    {item.name}
                  </a>
                )}
              </div>
            ))}

            {/* Mobile User Section */}
            <div className="pt-4 pb-3 border-t border-white/10">
              <div className="flex items-center px-3">
                <div className="flex-shrink-0">
                  <img
                    className="h-10 w-10 rounded-full ring-2 ring-white/30"
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt="User avatar"
                  />
                </div>
                <div className="ml-3 min-w-0 flex-1">
                  <div className="text-sm font-medium text-white truncate">
                    {user?.name || 'John Doe'}
                  </div>
                  <div className="text-xs text-white/70 truncate">
                    {user?.email || 'john@example.com'}
                  </div>
                </div>
              </div>
              <button
                className="w-full mt-3 px-4 py-2 rounded-lg text-sm font-medium bg-[#022B69] text-white hover:bg-blue-800 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handleLogout}
                disabled={isLoggingOut}
              >
                {isLoggingOut ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Logging out...
                  </>
                ) : (
                  <>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop for mobile menu */}
      {isOpen && isAuthenticated && (
        <div
          className="fixed inset-0 bg-black/30 lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </nav>
  );
}