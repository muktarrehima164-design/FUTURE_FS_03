import { NavLink, Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FiPhone } from 'react-icons/fi';
import { BUSINESS } from '../../utils/constants.js';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Contact', to: '/contact' }
];

function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Close mobile menu after navigation.
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav className="navbar navbar-expand-lg site-navbar sticky-top">
      <div className="container">
        <Link className="navbar-brand brand-mark" to="/" aria-label={`${BUSINESS.name} home`}>
          {BUSINESS.name}<span>.</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="mainNavbar"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="mainNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {navItems.map((item) => (
              <li className="nav-item" key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `nav-link nav-link-custom ${isActive ? 'active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
              <a className="btn btn-brand-outline btn-sm me-lg-2 mb-2 mb-lg-0" href={`tel:${BUSINESS.phoneTel}`}>
                <FiPhone className="me-1" aria-hidden="true" /> Call
              </a>
            </li>
            <li className="nav-item mt-1 mt-lg-0">
              <Link className="btn btn-brand btn-sm" to="/reservation">
                Reserve a Table
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
