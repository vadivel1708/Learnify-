import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import coursesData from '../data/courses';

const CourseDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find the course from shared data
  const course = coursesData.find((item) => item.id === parseInt(id));

  if (!course) {
    return (
      <div className="course-detail-error">
        <h2>Course Not Found</h2>
        <p>Sorry, the course you are looking for does not exist or has been removed.</p>
        <Link to="/" className="btn-back-home">Back to Home</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(course);
    }
    Swal.fire({
      title: 'Added!',
      text: `${course.title} has been added to your cart.`,
      icon: 'success',
      timer: 1500,
      showConfirmButton: false,
    }).then(() => {
      navigate('/cart');
    });
  };

  return (
    <div className="course-detail-page">
      {/* Course Banner (Header Section) */}
      <section className="course-detail-banner">
        <div className="banner-content-wrapper">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> &gt; <Link to="/#courses">{course.category}</Link> &gt; <span>{course.title}</span>
          </div>
          <h1 className="course-detail-title">{course.title}</h1>
          <p className="course-detail-subtitle">{course.desc}</p>
          
          <div className="course-detail-rating-strip">
            <span className="bestseller-tag">{course.bestseller ? 'Bestseller' : 'Top Rated'}</span>
            <span className="rating-avg">{course.rating} ★</span>
            <span className="rating-count">({course.reviews} ratings)</span>
            <span className="student-count">4,812 students enrolled</span>
          </div>

          <div className="course-author-stamp">
            Created by <span className="author-name">{course.instructor}</span> · Last updated 6/2026 · 🌐 English [Auto]
          </div>
        </div>
      </section>

      {/* Main Container Layout */}
      <div className="course-detail-container">
        {/* Left Side Content */}
        <main className="course-detail-main">
          {/* What You'll Learn Section */}
          <section className="detail-section what-you-learn-box">
            <h2>What you'll learn</h2>
            <div className="learn-grid-list">
              <div className="learn-bullet">✔️ Build clean, semantic, and professional-grade projects from scratch.</div>
              <div className="learn-bullet">✔️ Master critical architecture patterns, optimization, and workflows.</div>
              <div className="learn-bullet">✔️ Understand SEO best practices, accessibility standards, and layouts.</div>
              <div className="learn-bullet">✔️ Structure databases, optimize queries, and design scalable APIs.</div>
              <div className="learn-bullet">✔️ Deploy production applications to cloud environments and automate workflows.</div>
              <div className="learn-bullet">✔️ Gain intermediate to advanced real-world industry problem-solving skills.</div>
            </div>
          </section>

          {/* Curriculum Section */}
          <section className="detail-section curriculum-box">
            <h2>Course content</h2>
            <div className="curriculum-meta-info">
              4 sections · 18 lectures · {course.duration} total length
            </div>
            
            <div className="curriculum-accordion">
              <div className="accordion-item">
                <div className="accordion-header">
                  <strong>Section 1: Course Introduction & Setup</strong>
                  <span>3 lectures · 45 mins</span>
                </div>
                <div className="accordion-body">
                  <div className="lecture-row">
                    <span>🎥 Welcome to the Course & Roadmap</span>
                    <span>10:24</span>
                  </div>
                  <div className="lecture-row">
                    <span>🎥 Development Environment Configuration</span>
                    <span>18:15</span>
                  </div>
                  <div className="lecture-row">
                    <span>🎥 First Project Boilerplate Code Walkthrough</span>
                    <span>16:21</span>
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <div className="accordion-header">
                  <strong>Section 2: Core Fundamentals & Interactive Concepts</strong>
                  <span>6 lectures · 2 hrs 15 mins</span>
                </div>
              </div>

              <div className="accordion-item">
                <div className="accordion-header">
                  <strong>Section 3: Building Real-world Systems (Hands-on Lab)</strong>
                  <span>6 lectures · 4 hrs 12 mins</span>
                </div>
              </div>

              <div className="accordion-item">
                <div className="accordion-header">
                  <strong>Section 4: Performance Optimizations, Testing & Deployment</strong>
                  <span>3 lectures · 1 hr 30 mins</span>
                </div>
              </div>
            </div>
          </section>

          {/* Requirements Section */}
          <section className="detail-section requirements-box">
            <h2>Requirements</h2>
            <ul className="requirements-list">
              <li>Basic computer literacy and a high-speed internet connection.</li>
              <li>A working installation of Visual Studio Code (or equivalent editor).</li>
              <li>No prior advanced programming experience is required — we cover theory from scratch!</li>
            </ul>
          </section>

          {/* Description Section */}
          <section className="detail-section description-box">
            <h2>Description</h2>
            <p>
              Are you looking to fast-track your career and acquire high-paying technical skills? This course is carefully crafted to turn raw beginners into certified industry-grade professionals. You will gain deep theoretical insights combined with hands-on practice labs and active project exercises.
            </p>
            <p style={{ marginTop: 12 }}>
              We cover best practices, edge cases, writing clean code, architectural structures, and common pitfalls you need to avoid. By the end of this course, you will have completed multiple functional projects that you can confidently show on your portfolio to potential clients and recruiters.
            </p>
          </section>

          {/* Instructor Bio Section */}
          <section className="detail-section instructor-box">
            <h2>Instructor</h2>
            <div className="instructor-badge-header">
              <div className="inst-avatar" />
              <div className="inst-stats">
                <h3>{course.instructor}</h3>
                <p className="inst-title">Senior Software Architect & Mentor</p>
                <div className="inst-stat-item">⭐ 4.8 Instructor Rating</div>
                <div className="inst-stat-item">💬 18,245 Reviews</div>
                <div className="inst-stat-item">🎓 98,240 Students</div>
                <div className="inst-stat-item">🎥 12 Courses</div>
              </div>
            </div>
            <p className="instructor-bio">
              {course.instructor} is a software veteran with over 12 years of architecture design and system programming experience. Known for designing modular APIs and tutoring hundreds of thousands of learners globally, they focus on explaining complex logic with simple, relatable visual diagrams and hands-on examples.
            </p>
          </section>
        </main>

        {/* Right Side Sidebar (Purchase Widget) */}
        <aside className="course-purchase-sidebar">
          <div className="purchase-card">
            <div 
              className="purchase-card-preview" 
              style={{ backgroundImage: `url(${course.image})` }} 
            />
            <div className="purchase-card-body">
              <div className="purchase-price-row">
                <span className="current-price">₹{course.price}</span>
                <span className="old-price">₹3,499</span>
                <span className="percent-off">77% off</span>
              </div>
              <p className="price-urgency-timer">⏰ <strong>5 hours left</strong> at this special price!</p>

              <button 
                type="button" 
                className="btn-add-to-cart-sidebar" 
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
              
              <button 
                type="button" 
                className="btn-buy-now-sidebar"
                onClick={handleAddToCart}
              >
                Buy now
              </button>
              
              <small className="guarantee-text">30-Day Money-Back Guarantee</small>

              <div className="includes-list-box">
                <h4>This course includes:</h4>
                <ul>
                  <li>📺 {course.duration} on-demand video</li>
                  <li>📝 8 coding articles & exercises</li>
                  <li>📂 Downloadable setup resources</li>
                  <li>♾️ Full lifetime access</li>
                  <li>📱 Access on mobile and TV</li>
                  <li>🏆 Certificate of completion</li>
                </ul>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CourseDetail;
