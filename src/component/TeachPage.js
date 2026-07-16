import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const stats = [
  { value: '73M+', label: 'Students worldwide' },
  { value: '75+', label: 'Languages supported' },
  { value: '900M+', label: 'Course enrollments' },
  { value: '180+', label: 'Countries reached' },
];

const reasons = [
  {
    icon: '🎓',
    title: 'Teach your way',
    desc: 'Publish the course you want, in the way you want, and always have control of your own content.',
  },
  {
    icon: '💰',
    title: 'Inspire learners',
    desc: 'Teach what you know and help learners explore their interests, gain new skills, and advance their careers.',
  },
  {
    icon: '🌍',
    title: 'Get rewarded',
    desc: 'Expand your professional network, build your expertise, and earn money on each paid enrollment.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Plan your curriculum',
    desc: 'You start with your passion and knowledge. Then choose a promising topic with the Learnify Marketplace Insights tool.',
  },
  {
    num: '02',
    title: 'Record your video',
    desc: 'Use basic tools like a smartphone or DSLR camera. Add a good microphone and you can record and upload your videos.',
  },
  {
    num: '03',
    title: 'Launch your course',
    desc: "Publish your course on Learnify's platform and get discovered by millions of students around the world.",
  },
];

const faqs = [
  {
    q: 'Who is eligible to become a Learnify instructor?',
    a: 'Anyone! If you have knowledge or a skill that others want to learn, you can create a course on Learnify. Our instructors come from a wide range of backgrounds and teach on hundreds of topics.',
  },
  {
    q: 'How much money can I earn from my course?',
    a: 'Instructor earnings vary by course, audience size, and pricing. Top Learnify instructors earn millions of dollars per year. We offer competitive revenue share and promotional deals.',
  },
  {
    q: 'Do I need teaching experience?',
    a: 'No prior teaching experience is required. We provide free resources and support to help you create your first course, from planning your curriculum to recording and editing your videos.',
  },
  {
    q: 'What is the Learnify revenue share model?',
    a: 'Instructors earn a percentage of the revenue from every paid enrollment. The exact percentage depends on whether the student came through an instructor promotion, organic Learnify discovery, or a partner channel.',
  },
];

const TeachPage = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', topic: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.topic) {
      setSubmitted(true);
    }
  };

  return (
    <div className="teach-page">
      {/* ── Hero ─────────────────────────────── */}
      <section className="teach-hero">
        <div className="teach-hero__glow teach-hero__glow--1" />
        <div className="teach-hero__glow teach-hero__glow--2" />
        <div className="teach-hero__content">
          <span className="teach-hero__eyebrow">🚀 Join 73M+ learners</span>
          <h1 className="teach-hero__title">
            Come teach with&nbsp;
            <span className="teach-hero__brand">Learnify</span>
          </h1>
          <p className="teach-hero__subtitle">
            Share your expertise with millions of passionate learners. Build your
            audience, grow your income, and make a real impact — on your own
            schedule.
          </p>
          <div className="teach-hero__cta-row">
            <a href="#get-started" className="btn-teach-primary">
              Get Started Today
            </a>
            <a href="#how-it-works" className="btn-teach-ghost">
              See How It Works ↓
            </a>
          </div>
        </div>
        <div className="teach-hero__visual">
          <div className="teach-floating-card teach-floating-card--1">
            <span className="tfc-icon">🎯</span>
            <span className="tfc-label">Your Course</span>
          </div>
          <div className="teach-orb" />
          <div className="teach-floating-card teach-floating-card--2">
            <span className="tfc-icon">💸</span>
            <span className="tfc-label">Earn Royalties</span>
          </div>
          <div className="teach-floating-card teach-floating-card--3">
            <span className="tfc-icon">⭐</span>
            <span className="tfc-label">5★ Reviews</span>
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────── */}
      <section className="teach-stats">
        {stats.map((s, i) => (
          <div className="teach-stat" key={i}>
            <span className="teach-stat__value">{s.value}</span>
            <span className="teach-stat__label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* ── Reasons ──────────────────────────── */}
      <section className="teach-reasons">
        <div className="teach-section-header">
          <h2>So many reasons to start</h2>
          <p>
            Join a global community of instructors and learners. Create courses
            on any topic, from tech to creativity, at your own pace.
          </p>
        </div>
        <div className="teach-reasons__grid">
          {reasons.map((r, i) => (
            <div className="teach-reason-card" key={i}>
              <span className="teach-reason-card__icon">{r.icon}</span>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How It Works ─────────────────────── */}
      <section id="how-it-works" className="teach-how-it-works">
        <div className="teach-hiw__inner">
          <div className="teach-section-header teach-section-header--light">
            <h2>How to begin</h2>
            <p>Three simple steps to launch your first course on Learnify.</p>
          </div>
          <div className="teach-steps">
            {steps.map((s, i) => (
              <div className="teach-step" key={i}>
                <div className="teach-step__num">{s.num}</div>
                <div className="teach-step__body">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
                {i < steps.length - 1 && <div className="teach-step__arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────── */}
      <section className="teach-instructor-stories">
        <div className="teach-section-header">
          <h2>Instructors share their stories</h2>
        </div>
        <div className="teach-stories-grid">
          {[
            {
              name: 'Priya R.',
              role: 'Frontend Instructor',
              quote:
                'I published my first React course and within 6 months I had 12,000 students. Learnify changed my life completely.',
              earnings: '₹8.4L earned',
              avatar: '👩‍💻',
            },
            {
              name: 'Marcus T.',
              role: 'Data Science Instructor',
              quote:
                'The platform just works. I focus on creating great content and Learnify handles everything else — marketing, payments, support.',
              earnings: '₹22L earned',
              avatar: '👨‍🔬',
            },
            {
              name: 'Sara K.',
              role: 'UX Design Instructor',
              quote:
                'I went from freelancer to full-time course creator in under a year. The flexibility is incredible and the community is amazing.',
              earnings: '₹6.1L earned',
              avatar: '👩‍🎨',
            },
          ].map((s, i) => (
            <div className="teach-story-card" key={i}>
              <div className="teach-story-card__avatar">{s.avatar}</div>
              <div className="teach-story-card__body">
                <p className="teach-story-card__quote">"{s.quote}"</p>
                <strong>{s.name}</strong>
                <span>{s.role}</span>
                <div className="teach-story-card__earnings">{s.earnings}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────── */}
      <section className="teach-faq">
        <div className="teach-section-header">
          <h2>Frequently asked questions</h2>
        </div>
        <div className="teach-faq__list">
          {faqs.map((f, i) => (
            <div
              className={`teach-faq__item ${openFaq === i ? 'open' : ''}`}
              key={i}
            >
              <button
                className="teach-faq__question"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                type="button"
              >
                <span>{f.q}</span>
                <span className="teach-faq__chevron">
                  {openFaq === i ? '−' : '+'}
                </span>
              </button>
              {openFaq === i && (
                <div className="teach-faq__answer">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Get Started Form ─────────────────── */}
      <section id="get-started" className="teach-get-started">
        <div className="teach-get-started__inner">
          <div className="teach-get-started__copy">
            <h2>Ready to share your knowledge?</h2>
            <p>
              Join thousands of instructors who are already earning on Learnify.
              Fill in a few details and our team will reach out to help you get
              started.
            </p>
            <ul className="teach-perks">
              <li>✅ Free instructor account</li>
              <li>✅ No upfront costs</li>
              <li>✅ Dedicated instructor support</li>
              <li>✅ Earn up to 97% of revenue</li>
            </ul>
          </div>

          <div className="teach-get-started__form-card">
            {submitted ? (
              <div className="teach-success">
                <div className="teach-success__icon">🎉</div>
                <h3>You're on the list!</h3>
                <p>
                  We'll reach out to <strong>{formData.email}</strong> within
                  24 hours with next steps.
                </p>
                <Link to="/" className="btn-teach-primary" style={{ display: 'inline-flex', marginTop: '16px' }}>
                  ← Back to Home
                </Link>
              </div>
            ) : (
              <form className="teach-form" onSubmit={handleSubmit}>
                <h3>Start your instructor journey</h3>
                <div className="teach-form__group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Priya Sharma"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="teach-form__group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="teach-form__group">
                  <label>Course Topic</label>
                  <input
                    type="text"
                    placeholder="e.g. React, Machine Learning, Photography..."
                    value={formData.topic}
                    onChange={(e) =>
                      setFormData({ ...formData, topic: e.target.value })
                    }
                    required
                  />
                </div>
                <button type="submit" className="btn-teach-primary btn-teach-primary--full">
                  Apply to Teach →
                </button>
                <p className="teach-form__disclaimer">
                  By submitting you agree to our{' '}
                  <Link to="/">Terms of Service</Link> and{' '}
                  <Link to="/">Privacy Policy</Link>.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeachPage;
