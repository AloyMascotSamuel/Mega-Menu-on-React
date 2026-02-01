import { useState, useEffect } from 'react'
import { NAV_ITEMS, PRODUCT_NAV_ITEMS, SOLUTION_NAV_ITEMS, COMPANY_NAV_ITEMS, FOR_HOTELS_NAV_ITEMS } from '../../../lib/constants/nav.constants'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activePath, setActivePath] = useState(window.location.pathname)
  const [loginType, setLoginType] = useState('user_login')
  const [isLoginDropdownOpen, setIsLoginDropdownOpen] = useState(false)

  // Map nav items to their sub-menus
  const subMenuMap: Record<string, any[]> = {
    'products': PRODUCT_NAV_ITEMS,
    'solutions': SOLUTION_NAV_ITEMS,
    'company': COMPANY_NAV_ITEMS,
    'for hotels': FOR_HOTELS_NAV_ITEMS,
  }

  // Update active path when location changes
  useEffect(() => {
    setActivePath(window.location.pathname)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const handleNavClick = (path: string) => {
    setActivePath(path)
    setIsMobileMenuOpen(false)
  }

  const isLinkActive = (path: string) => {
    return activePath === path
  }

  const getLoginLabel = () => {
    return loginType === 'user_login' ? 'User Login' : 'Hotel Login'
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-[#000000] to-[#333333] bg-clip-text text-transparent uppercase">Engine</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center flex-1 px-4">
            <ul className="flex items-center gap-1 flex-wrap justify-center w-full">
              {NAV_ITEMS.map((link) => {
                const hasSubmenu = subMenuMap[link.name]
                return (
                  <li 
                    key={link.name}
                    className="relative group py-2"
                  >
                    <a
                      href={link.path}
                      onClick={() => handleNavClick(link.path)}
                      className={`px-3 py-2 rounded-full text-xs lg:text-sm font-medium transition-all duration-300 capitalize flex items-center gap-2 whitespace-nowrap ${
                        isLinkActive(link.path)
                          ? 'bg-gray-900 text-white shadow-lg'
                          : 'text-gray-700 group-hover:bg-gray-100'
                      }`}
                    >
                      {link.name}
                      {hasSubmenu && (
                        <svg className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      )}
                    </a>

                    {/* Mega Menu Dropdown */}
                    {hasSubmenu && (
                      <div className="fixed top-15 left-1/2 transform -translate-x-1/2 mt-0 bg-white rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 group-hover:translate-y-0 translate-y-2 z-50 border border-gray-100 pointer-events-none group-hover:pointer-events-auto mega-menu w-full md:w-3/4  h-auto">
                        <div className="p-8">
                          <div className="flex gap-12 items-stretch w-full">
                            {/* Nav Links Section */}
                            <div className="flex flex-col gap-6 min-w-max flex-1">
                              {subMenuMap[link.name].map((subItem) => (
                                <div key={subItem.name} className="flex flex-col group/item">
                                  <a
                                    href={subItem.path}
                                    onClick={() => handleNavClick(subItem.path)}
                                    className={`uppercase font-semibold text-sm mb-1 hover:text-blue-600 transition-colors duration-200 ${
                                      isLinkActive(subItem.path)
                                        ? 'text-blue-600'
                                        : 'text-gray-900'
                                    }`}
                                  >
                                    {subItem.name}
                                  </a>
                                  {subItem.description && (
                                    <p className="text-[13px] text-gray-600 leading-snug max-w-xs ">{subItem.description}</p>
                                  )}
                                </div>
                              ))}
                            </div>

                            {/* Images Section */}
                            <div className="flex gap-4 items-center flex-1">
                              {subMenuMap[link.name].slice(0, 3).map((subItem, index) => {
                                const widths = ['100px', '210px', '300px']
                                return (
                                  <div
                                    key={`${subItem.name}-img-${index}`}
                                    className="overflow-hidden rounded-lg flex-shrink-0 h-80 lg:h-80 group-hover/item:shadow-xl transition-shadow duration-300"
                                    style={{ width: widths[index] }}
                                  >
                                    <img
                                      src={subItem.image}
                                      alt={subItem.name}
                                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                                    />
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Desktop Right Section */}
          <div className="hidden lg:flex items-center space-x-3 flex-shrink-0">
            {/* Custom Login Dropdown Modal */}
            <div className="relative">
              <button
                onClick={() => setIsLoginDropdownOpen(!isLoginDropdownOpen)}
                title="Select login type"
                className="px-4 py-2 rounded-full text-sm font-medium border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 flex items-center gap-2 group"
              >
                <span>{getLoginLabel()}</span>
                <svg className={`w-4 h-4 transition-transform duration-300 ${isLoginDropdownOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>

              {/* Login Dropdown Modal */}
              {isLoginDropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-30"
                    onClick={() => setIsLoginDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 z-40 animate-in fade-in duration-200">
                    <div className="p-3 space-y-2">
                      {[
                        { value: 'user_login', label: ' User Login' },
                        { value: 'hotel_login', label: ' Hotel Login' }
                      ].map(option => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setLoginType(option.value)
                            setIsLoginDropdownOpen(false)
                          }}
                          className={`w-full px-4 py-3 rounded-lg text-sm font-medium text-left transition-all duration-200 ${
                            loginType === option.value
                              ? 'bg-gray-900 text-white'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Sign up Button */}
            <button
              title="Sign up for free"
              className="px-6 py-2 bg-[#000000] text-white rounded-full text-sm font-bold hover:bg-[#333221] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Sign up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            title={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-full text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          >
            <svg
              className="h-6 w-6"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4 animate-in fade-in duration-300">
            <nav className="space-y-1 mb-4">
              <ul className="space-y-1">
                {NAV_ITEMS.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.path}
                      onClick={() => handleNavClick(link.path)}
                      className={`block px-4 py-2 rounded-lg text-base font-medium transition-all duration-200 capitalize ${
                        isLinkActive(link.path)
                          ? 'bg-gray-900 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {link.name}
                    </a>
                    {subMenuMap[link.name] && (
                      <ul className="ml-4 mt-2 space-y-1 border-l-2 border-gray-200 pl-2">
                        {subMenuMap[link.name].map((subItem) => (
                          <li key={subItem.name}>
                            <a
                              href={subItem.path}
                              onClick={() => handleNavClick(subItem.path)}
                              className={`block px-3 py-2 rounded-lg text-sm capitalize transition-all duration-200 ${
                                isLinkActive(subItem.path)
                                  ? 'bg-blue-600 text-white font-medium'
                                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                              }`}
                            >
                              {subItem.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* Mobile Right Section */}
            <div className="space-y-3 border-t border-gray-200 pt-4">
              {/* Mobile Login Dropdown */}
              <div>
                <button
                  onClick={() => setIsLoginDropdownOpen(!isLoginDropdownOpen)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:border-gray-400 flex items-center justify-between"
                >
                  <span>{getLoginLabel()}</span>
                  <svg className={`w-4 h-4 transition-transform ${isLoginDropdownOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                {isLoginDropdownOpen && (
                  <div className="mt-2 space-y-2 bg-gray-50 p-3 rounded-lg">
                    {[
                      { value: 'user_login', label: ' User Login' },
                      { value: 'hotel_login', label: ' Hotel Login' }
                    ].map(option => (
                      <button
                        key={option.value}
                        onClick={() => {
                          setLoginType(option.value)
                          setIsLoginDropdownOpen(false)
                        }}
                        className={`w-full px-3 py-2 rounded-lg text-sm font-medium text-left transition-all duration-200 ${
                          loginType === option.value
                            ? 'bg-gray-900 text-white'
                            : 'text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Sign up Button */}
              <button
                title="Sign up for free"
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-all duration-200"
              >
                Sign up for free
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
