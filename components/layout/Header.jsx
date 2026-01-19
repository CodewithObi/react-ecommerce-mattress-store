import React from 'react';

/**
 * Header - Main navigation header
 */
function Header({
  cartCount = 0,
  onCartClick,
  onAccountClick,
  className = ''
}) {
  return (
    <header className={`fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-40 border-b border-gray-100 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Logo />

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink href="#">Mattresses</NavLink>
            <NavLink href="#">Compare</NavLink>
            <NavLink href="#">Financing</NavLink>
            <NavLink href="#">Reviews</NavLink>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <HeaderButton onClick={onAccountClick} aria-label="Account">
              <UserIcon />
            </HeaderButton>
            
            <HeaderButton
              onClick={onCartClick}
              variant="primary"
              badge={cartCount}
              aria-label={`Cart with ${cartCount} items`}
            >
              <CartIcon />
            </HeaderButton>
          </div>
        </div>
      </div>
    </header>
  );
}

// Logo component
function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-indigo-900 rounded-xl flex items-center justify-center">
        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      </div>
      <span className="text-xl font-bold text-gray-900 tracking-tight">DreamWell</span>
    </div>
  );
}

// Navigation link
function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="text-sm font-medium text-gray-600 hover:text-indigo-900 transition-colors"
    >
      {children}
    </a>
  );
}

// Header button
function HeaderButton({ children, onClick, variant = 'default', badge, ...props }) {
  const baseClasses = 'relative w-10 h-10 rounded-xl flex items-center justify-center transition-colors';
  const variantClasses = variant === 'primary'
    ? 'bg-indigo-900 text-white hover:bg-indigo-800'
    : 'bg-gray-100 text-gray-600 hover:bg-gray-200';

  return (
    <button className={`${baseClasses} ${variantClasses}`} onClick={onClick} {...props}>
      {children}
      {badge > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
          {badge}
        </span>
      )}
    </button>
  );
}

// Icons
function UserIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  );
}

// Export sub-components
Header.Logo = Logo;
Header.NavLink = NavLink;
Header.Button = HeaderButton;

export default Header;
