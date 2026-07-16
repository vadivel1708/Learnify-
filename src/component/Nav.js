// import React, { useEffect, useRef, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// const Nav = ({ cartItems = [] }) => {
//   const navigate = useNavigate();
//   const headerRef = useRef(null);
//   const lastScrollY = useRef(0);
//   const [hidden, setHidden] = useState(false);

//   /* ── Auto-hide on scroll down, reveal on scroll up ── */
//   useEffect(() => {
//     const handleScroll = () => {
//       const currentY = window.scrollY;
//       if (currentY > lastScrollY.current && currentY > 80) {
//         // Scrolling DOWN → hide
//         setHidden(true);
//       } else {
//         // Scrolling UP → show
//         setHidden(false);
//       }
//       lastScrollY.current = currentY;
//     };

//     window.addEventListener('scroll', handleScroll, { passive: true });
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const handleAboutClick = (e) => {
//     e.preventDefault();
//     const footerEl =
//       document.getElementById('site-footer') ||
//       document.getElementById('footer');
//     if (footerEl) {
//       footerEl.scrollIntoView({ behavior: 'smooth' });
//     } else {
//       navigate('/');
//       setTimeout(() => {
//         const target =
//           document.getElementById('site-footer') ||
//           document.getElementById('footer');
//         if (target) target.scrollIntoView({ behavior: 'smooth' });
//       }, 300);
//     }
//   };

//   return (
//     <header
//       ref={headerRef}
//       className="learnify-nav-header"
//       style={{
//         transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
//         transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
//       }}
//     >
//       <div className="learnify-nav-container">
//         {/* Logo */}
//         <Link to="/" className="learnify-logo">
//           learnify
//         </Link>

//         {/* Categories Dropdown */}
//         <div className="learnify-categories-dropdown">
//           <button className="categories-btn" type="button">
//             Categories
//           </button>
//           <div className="dropdown-menu">
//             <Link to="/#courses">Development</Link>
//             <Link to="/#courses">Business</Link>
//             <Link to="/#courses">Finance &amp; Accounting</Link>
//             <Link to="/#courses">IT &amp; Software</Link>
//             <Link to="/#courses">Office Productivity</Link>
//             <Link to="/#courses">Personal Development</Link>
//             <Link to="/#courses">Design</Link>
//             <Link to="/#courses">Marketing</Link>
//             <Link to="/#courses">Lifestyle</Link>
//           </div>
//         </div>

//         {/* Search Bar */}
//         <div className="learnify-search-bar">
//           <span className="search-icon">🔍</span>
//           <input
//             type="text"
//             placeholder="Search for anything (e.g. Python, React...)"
//             onKeyDown={(e) => {
//               if (e.key === 'Enter') {
//                 navigate(`/?search=${e.target.value}#courses`);
//               }
//             }}
//           />
//         </div>

//         {/* Text Links */}
//         <div className="learnify-nav-text-links">
//           <Link
//             to="/?view=courses"
//             className="nav-text-link"
//             onClick={(e) => {
//               setTimeout(() => {
//                 document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
//               }, 100);
//             }}
//           >
//             Courses
//           </Link>

//           {/* ── Teach on Learnify → dedicated /teach page ── */}
//           <Link to="/teach" className="nav-text-link nav-text-link--highlight">
//             Teach on Learnify
//           </Link>

//           <a href="#footer" onClick={handleAboutClick} className="nav-text-link">
//             About
//           </a>
//         </div>

//         {/* Cart Icon */}
//         <div className="learnify-nav-cart">
//           <Link to="/cart" className="nav-cart-icon-btn">
//             <span className="cart-icon">🛒</span>
//             {cartItems.length > 0 && (
//               <span className="learnify-cart-badge">{cartItems.length}</span>
//             )}
//           </Link>
//         </div>

//         {/* Action Buttons */}
//         <div className="learnify-nav-actions">
//           <Link to="/login" className="btn-login">
//             Log in
//           </Link>
//           <Link to="/register" className="btn-signup">
//             Sign up
//           </Link>
//           <button className="btn-globe" type="button">
//             🌐
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Nav;






import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Nav = ({ cartItems = [],onLogout }) => {
  const navigate = useNavigate();
  const headerRef = useRef(null);
  const lastScrollY = useRef(0);
  const [hidden, setHidden] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  /* ── Check login status on mount + listen for auth changes ── */
  useEffect(() => {
    const loadUser = () => {
      const stored = localStorage.getItem('currentUser');
      setCurrentUser(stored ? JSON.parse(stored) : null);
    };

    loadUser();
    window.addEventListener('authChange', loadUser);
    return () => window.removeEventListener('authChange', loadUser);
  }, []);

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  /* ── Auto-hide on scroll down, reveal on scroll up ── */
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current && currentY > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAboutClick = (e) => {
    e.preventDefault();
    const footerEl =
      document.getElementById('site-footer') ||
      document.getElementById('footer');
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        const target =
          document.getElementById('site-footer') ||
          document.getElementById('footer');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  return (
    <header
      ref={headerRef}
      className="learnify-nav-header"
      style={{
        transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
        transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <div className="learnify-nav-container">
        {/* Logo */}
        <Link to="/" className="learnify-logo">
          learnify
        </Link>

        {/* Categories Dropdown */}
        <div className="learnify-categories-dropdown">
          <button className="categories-btn" type="button">
            Categories
          </button>
          <div className="dropdown-menu">
            <Link to="/#courses">Development</Link>
            <Link to="/#courses">Business</Link>
            <Link to="/#courses">Finance &amp; Accounting</Link>
            <Link to="/#courses">IT &amp; Software</Link>
            <Link to="/#courses">Office Productivity</Link>
            <Link to="/#courses">Personal Development</Link>
            <Link to="/#courses">Design</Link>
            <Link to="/#courses">Marketing</Link>
            <Link to="/#courses">Lifestyle</Link>
          </div>
        </div>

        {/* Search Bar */}
        <div className="learnify-search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search for anything (e.g. Python, React...)"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                navigate(`/?search=${e.target.value}#courses`);
              }
            }}
          />
        </div>

        {/* Text Links */}
        <div className="learnify-nav-text-links">
          <Link
            to="/?view=courses"
            className="nav-text-link"
            onClick={(e) => {
              setTimeout(() => {
                document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
          >
            Courses
          </Link>

          <Link to="/teach" className="nav-text-link nav-text-link--highlight">
            Teach on Learnify
          </Link>

          <a href="#footer" onClick={handleAboutClick} className="nav-text-link">
            About
          </a>
        </div>

        {/* Cart Icon */}
        <div className="learnify-nav-cart">
          <Link to="/cart" className="nav-cart-icon-btn">
            <span className="cart-icon">🛒</span>
            {cartItems.length > 0 && (
              <span className="learnify-cart-badge">{cartItems.length}</span>
            )}
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="learnify-nav-actions">
          {currentUser ? (
            <>
              <Link to="/profile" className="btn-login">
                {currentUser.userName || 'Profile'}
              </Link>
              <button className="btn-signup" type="button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-login">
                Log in
              </Link>
              <Link to="/register" className="btn-signup">
                Sign up
              </Link>
            </>
          )}
          <button className="btn-globe" type="button">
            🌐
          </button>
        </div>
      </div>
    </header>
  );
};

export default Nav;