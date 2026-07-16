import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Course from './Course';
import coursesData from '../data/courses';

const categoryTabs = ['All', 'Frontend', 'Backend', 'Languages', 'Databases', 'DevOps', 'AI'];

const trustLogos = [
  'Volkswagen',
  'Samsung',
  'Cisco',
  'Vimeo',
  'P&G',
  'Hewlett Packard',
  'Citi',
  'Ericsson'
];

const testimonials = [
  { 
    quote: 'Learnify was truly a game-changer and a great guide for me as we brought AI to life in our team workflow.', 
    name: 'Alan Loh', 
    role: 'Technical Co-Founder' 
  },
  { 
    quote: 'The Python course did an amazing job explaining complex data models and script automation.', 
    name: 'Cira M.', 
    role: 'Software Engineer graduate' 
  },
  { 
    quote: 'Learnify gives me the ability to be persistent. I learned AWS Architecture and passed my solutions architect exam.', 
    name: 'William A.', 
    role: 'Partner, AWS' 
  },
  { 
    quote: 'I loved the courses about React Hooks. I was able to build my startup app in under a month.', 
    name: 'Ben C.', 
    role: 'UI Architect graduate' 
  },
];

const careerAccelerators = [
  { 
    title: 'Cloud Engineer Pathway', 
    rating: '4.7', 
    reviews: '3,976 ratings', 
    hours: '45 total hours', 
    desc: 'Deploy cloud infrastructure',
    image: 'https://plus.unsplash.com/premium_photo-1733306493254-52b143296396?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2xvdWQlMjBjb21wdXRpbmd8ZW58MHx8MHx8fDA%3D'
  },
  { 
    title: 'Data Scientist Track', 
    rating: '4.8', 
    reviews: '2,584 ratings', 
    hours: '120 total hours', 
    desc: 'Analytics and Machine Learning Models',
    image: 'https://static.vecteezy.com/system/resources/thumbnails/005/442/693/small_2x/data-science-analytics-internet-and-technology-concept-concept-photo.jpg'
  },
  { 
    title: 'Full-Stack Developer Pathway', 
    rating: '4.9', 
    reviews: '9,215 ratings', 
    hours: '150 total hours', 
    desc: 'React, Node, DBs & Cloud',
    image: 'https://play-lh.googleusercontent.com/cp7Xq_WcoFg46_FEHfsSBTat7xpvfaGKYssdEncuOsv9nIZIPtQayQfPjBdnGguO6WQoYNs70RHzjcuDHlKagg'
  },
];

const Landpage = ({ onAddToCart }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCourses, setShowCourses] = useState(false);

  // Handle query params for search and courses visibility
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchVal = params.get('search');
    const viewCourses = params.get('view') === 'courses';
    
    setShowCourses(viewCourses);
    
    if (searchVal !== null) {
      setSearchQuery(searchVal);
    }
    
    if (viewCourses || searchVal) {
      setTimeout(() => {
        const coursesSection = document.getElementById('courses');
        if (coursesSection) {
          coursesSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  // Filter courses based on tab and search query
  const filteredCourses = useMemo(() => {
    return coursesData.filter((course) => {
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
      const matchesSearch = 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleAddToCartAndNavigate = (course) => {
    if (onAddToCart) {
      onAddToCart(course);
    }
    navigate('/cart');
  };

  return (
    <div className="learnify-homepage">
      {/* Top Banner Promotion */}
      <section className="learnify-hero-banner">
        <div className="hero-banner-content">
          <div className="hero-floating-card">
            <h1>Jump into learning for less</h1>
            <p>Find courses on almost any topic, from HTML to AI agents. Courses starting at ₹799. Ends July 14.</p>
          </div>
          <div className="hero-image-decor">
            <div className="decor-yellow-circle"></div>
          </div>
        </div>
      </section>

      {/* Quick Skill Pathways Strip */}
      <section className="learnify-skills-strip">
        <h2>Learn essential career and life skills</h2>
        <div className="skills-strip-grid">
          <div className="strip-item">
            <span className="strip-icon">🧠</span>
            <div className="strip-text">
              <strong>Generative AI</strong>
              <small>Prompt design, RAG & agents</small>
            </div>
          </div>
          <div className="strip-item">
            <span className="strip-icon">🏆</span>
            <div className="strip-text">
              <strong>IT Certifications</strong>
              <small>AWS, Azure & Google Cloud</small>
            </div>
          </div>
          <div className="strip-item">
            <span className="strip-icon">💻</span>
            <div className="strip-text">
              <strong>Web Development</strong>
              <small>React, Node & Fullstack</small>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Main Courses Section */}
      {showCourses && (
      <section id="courses" className="learnify-courses-section">
        <div className="courses-section-header">
          <h2>Trending courses</h2>
          <p>Choose from over 20+ expert-led, interactive coding and systems engineering courses</p>
        </div>

        {/* Categories Tabs */}
        <div className="courses-categories-tabs">
          {categoryTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`category-tab-btn ${selectedCategory === tab ? 'active' : ''}`}
              onClick={() => setSelectedCategory(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Inline Search Bar */}
        <div className="inline-search-filter">
          <input
            type="text"
            placeholder="Filter courses below by title or topic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search-btn" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>

        {/* Courses Cards Grid */}
        {filteredCourses.length > 0 ? (
          <div className="courses-cards-grid">
            {filteredCourses.map((course) => (
              <Course
                key={course.id}
                id={course.id}
                image={course.image}
                title={course.title}
                course={course.desc}
                price={course.price}
                rating={course.rating}
                reviews={course.reviews}
                duration={course.duration}
                lessons={course.lessons}
                level={course.level}
                instructor={course.instructor}
                onBuy={() => handleAddToCartAndNavigate(course)}
              />
            ))}
          </div>
        ) : (
          <div className="courses-no-results">
            <h3>No courses matching your filters</h3>
            <p>Try searching for another topic or reset the active filters.</p>
            <button 
              type="button" 
              className="btn-reset-filters"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
      )}

      {/* Learnify Personal Plan Promotion */}
      <section className="learnify-promo-banner-section">
        <div className="learnify-promo-box">
          <div className="promo-left">
            <h2>Build your career with a Personal Plan subscription</h2>
            <p>Get unlimited access to 10,000+ top-rated courses on software development, data science, project management, and more. Try it for free today.</p>
            <ul className="promo-feature-list">
              <li>✔️ Hands-on coding workspaces & projects</li>
              <li>✔️ Certification prep for AWS, PMI, and more</li>
              <li>✔️ Learn from top industry experts</li>
            </ul>
            <button type="button" className="btn-promo-sub">Subscribe Now</button>
          </div>
          <div className="promo-right">
            <div className="promo-avatar-badge">

              <strong>Alan Loh</strong>
              <span>Lead Frontend Dev</span>
            </div>
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="learnify-testimonials-section">
        <h2>How our learners achieve their goals</h2>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <span className="quote-mark">“</span>
              <p className="quote-body">{t.quote}</p>
              <div className="author-info">
                <div className="author-details">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications Box */}
      <section className="learnify-certifications-banner">
        <div className="cert-content">
          <h2>Get certified and get ahead in your career</h2>
          <p>Prep for your AWS Certified Solutions Architect, CompTIA A+, or PMP exams with Learnify practice tests and modules.</p>
          <div className="cert-badge-row">
            <span className="badge-item">AWS Certified</span>
            <span className="badge-item">CompTIA</span>
            <span className="badge-item">PMI (PMP)</span>
            <span className="badge-item">Google Cloud</span>
          </div>
        </div>
      </section>

      {/* Career Accelerators */}
      <section className="learnify-career-accelerators">
        <h2>Ready to reimagine your career?</h2>
        <p className="section-subtitle">Accelerate your progress with job-focused learning paths.</p>
        <div className="accelerators-grid">
          {careerAccelerators.map((a, i) => (
            <div className="accelerator-card" key={i}>
              <div className="accelerator-banner">
                <img src={a.image} alt={a.title} />
              </div>
              <div className="accelerator-info">
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
                <div className="accelerator-meta">
                  <span>★ {a.rating}</span>
                  <span>({a.reviews})</span>
                  <span>· {a.hours}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust logos Strip — animated marquee */}
      <div className="learnify-trust-strip">
        <p>Trusted by over 17,000 companies and millions of learners around the world</p>
        <div className="logos-marquee-track">
          {/* Doubled set for seamless infinite loop */}
          <div className="logos-marquee-inner">
            {[...trustLogos, ...trustLogos].map((company, i) => (
              <span key={i} className="trust-logo">{company}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Dark Footer Columns and Info */}
      <footer id="site-footer" className="learnify-site-footer">
        <div className="footer-links-grid">
          <div className="footer-col">
            <h4>In-demand Careers</h4>
            <Link to="/#courses">Full Stack Developer</Link>
            <Link to="/#courses">Data Scientist</Link>
            <Link to="/#courses">Cloud Architect</Link>
            <Link to="/#courses">DevOps Engineer</Link>
          </div>
          <div className="footer-col">
            <h4>Web Development</h4>
            <Link to="/#courses">HTML & CSS</Link>
            <Link to="/#courses">JavaScript Pro</Link>
            <Link to="/#courses">React JS</Link>
            <Link to="/#courses">Next.js Apps</Link>
          </div>
          <div className="footer-col">
            <h4>IT Certifications</h4>
            <Link to="/#courses">AWS Cloud Practitioner</Link>
            <Link to="/#courses">Docker & Kubernetes</Link>
            <Link to="/#courses">CompTIA A+</Link>
            <Link to="/#courses">Azure Fundamentals</Link>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="#about" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <a href="https://about.learnify.com" target="_blank" rel="noopener noreferrer">About Learnify</a>
          </div>
        </div>
        <div className="footer-bottom-bar">
          <div className="footer-logo">learnify</div>
          <div className="copyright-text">© {new Date().getFullYear()} Learnify, Inc. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
};

export default Landpage;
