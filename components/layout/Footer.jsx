import React from 'react';

/**
 * Footer - Main site footer
 */
function Footer({ className = '' }) {
  const footerLinks = {
    shop: [
      { label: 'All Mattresses', href: '#' },
      { label: 'Bedding', href: '#' },
      { label: 'Pillows', href: '#' },
      { label: 'Bed Frames', href: '#' }
    ],
    support: [
      { label: 'Contact Us', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: 'Returns', href: '#' },
      { label: 'Warranty', href: '#' }
    ],
    company: [
      { label: 'About Us', href: '#' },
      { label: 'Reviews', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' }
    ]
  };

  return (
    <footer className={`bg-gray-900 text-white py-12 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <FooterLogo />
            <p className="text-gray-400 text-sm mt-4">
              Better sleep for a better life. Premium mattresses delivered directly to your door.
            </p>
          </div>

          {/* Link Columns */}
          <FooterLinkColumn title="Shop" links={footerLinks.shop} />
          <FooterLinkColumn title="Support" links={footerLinks.support} />
          <FooterLinkColumn title="Company" links={footerLinks.company} />
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} DreamWell Mattress Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// Footer Logo
function FooterLogo() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      </div>
      <span className="text-xl font-bold">DreamWell</span>
    </div>
  );
}

// Footer Link Column
function FooterLinkColumn({ title, links }) {
  return (
    <div>
      <h4 className="font-semibold mb-4">{title}</h4>
      <ul className="space-y-2 text-sm text-gray-400">
        {links.map((link, index) => (
          <li key={index}>
            <a href={link.href} className="hover:text-white transition-colors">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Export sub-components
Footer.Logo = FooterLogo;
Footer.LinkColumn = FooterLinkColumn;

export default Footer;
