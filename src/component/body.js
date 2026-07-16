import React, { useMemo, useState } from 'react';
import Course from './Course';

const courses = [
  {
    id: 1,
    title: 'HTML Essentials',
    desc: 'HTML & Web Semantics',
    category: 'Frontend',
    cat: 'frontend',
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=400&h=260&fit=crop',
    price: 29,
    rating: 4.8,
    reviews: 142,
    duration: '6 hrs',
    lessons: 12,
    level: 'Beginner',
    instructor: 'vettriKondan',
    bestseller: true,
  },
  {
    id: 2,
    title: 'CSS Masterclass',
    desc: 'CSS, Grid, Flexbox & Animations',
    category: 'Frontend',
    cat: 'frontend',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=260&fit=crop',
    price: 49,
    rating: 4.7,
    reviews: 218,
    duration: '14 hrs',
    lessons: 28,
    level: 'Intermediate',
    instructor: 'Maran',
    bestseller: true,
  },
  {
    id: 3,
    title: 'JavaScript Pro',
    desc: 'Modern ES6+, Async & OOP',
    category: 'Languages',
    cat: 'languages',
    image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=260&fit=crop',
    price: 79,
    rating: 4.9,
    reviews: 512,
    duration: '22 hrs',
    lessons: 45,
    level: 'Advanced',
    instructor: 'Leo Das',
    bestseller: true,
  },
  {
    id: 4,
    title: 'React 33',
    desc: 'React Hooks, Context, Suspense & Server Components',
    category: 'Frontend',
    cat: 'frontend',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=260&fit=crop',
    price: 99,
    rating: 4.9,
    reviews: 384,
    duration: '18 hrs',
    lessons: 36,
    level: 'Intermediate',
    instructor: 'Vettaikaran Venkatesh',
    bestseller: true,
  },
  {
    id: 5,
    title: 'Node.js Fundamentals',
    desc: 'Backend Development with Node.js',
    category: 'Backend',
    cat: 'backend',
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=260&fit=crop',
    price: 79,
    rating: 4.6,
    reviews: 142,
    duration: '10 hrs',
    lessons: 15,
    level: 'Intermediate',
    instructor: 'Michael Rayappan',
    bestseller: true,
  },
  {
    id: 6,
    title: 'Databases 101',
    desc: 'Introduction to Database Management',
    category: 'Databases',
    cat: 'databases',
    image: 'https://miro.medium.com/v2/resize:fit:1358/1*szBsfY6lp8A0jb1zOvJ0mw.jpeg',
    price: 99,
    rating: 4.8,
    reviews: 142,
    duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: true,
  },
  {
    id: 7,
    title: "TypeScript Deep Divec",
    desc: "Type Systems, Generics & Advanced Patterns",
    rating: 4.8,
    reviews: 267,
    price: 69,
    cat: "languages",
    img: "https://blog.logrocket.com/wp-content/uploads/2019/04/1_vK1lTdXqCjv7ob_j0TePLQ.png?w=1024",
    duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: true
  },
  {
    id: 8,
    title: "Next.js Full Stack",
    desc: "App Router, Server Actions & Edge",
    rating: 4.7,
    reviews: 198,
    price: 89,
    cat: "frontend",
    img: "https://miro.medium.com/v2/resize:fit:1024/1*4lt8xJM2X0o3mwdS7xbpug.png",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: false
  },
  {
    id: 9,
    title: "Python for DEVS",
    desc: "Data Structures, APIs & Scripting",
    rating: 4.9,
    reviews: 623,
    price: 59,
    cat: "languages",
    img:"https://tse2.mm.bing.net/th/id/OIP.Sss7ayjUXCGzxjUolx5OLwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: true 
  },
  { id: 10,
    title: "Docker & Kubernetes",
    desc: "Containerization & Orchestration",
    rating: 4.6,
    reviews: 189,
    price: 119,
    cat: "devops",
    img: "https://innostax.com/wp-content/uploads/2023/12/Featured_33859e24ad.webp",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: false
  },
  { id: 11,
    title: "GraphQL API Design",
    desc: "Schemas, Resolvers & Subscriptions",
    rating: 4.5,
    reviews: 134,
    price: 69,
    cat: "backend",
    img:"https://tse1.mm.bing.net/th/id/OIP.VOZETMtNL3nonbcjBIQN3wHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: false
  },
  {
    id: 12,
    title: "PostgreSQL Mastery",
    desc: "Advanced Queries, Indexing & Performance",
    rating: 4.7,
    reviews: 245,
    price: 89,
    cat: "databases",
    img: "https://media.s-bol.com/xgnYzBAmkkjE/DROqXVn/550x711.jpg",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: true
  },
  {
    id: 13,
    title: "Rust Programming",
    desc: "Memory Safety, Concurrency & Systems",
    rating: 4.8,
    reviews: 312,
    price: 99,
    cat: "languages",
    img:"https://esselr.vercel.app/_next/image?url=https:%2F%2Fcdn.sanity.io%2Fimages%2F40to7ztv%2Fproduction%2Fc946b8e30fb4959088da11266e7915aedd892f71-1377x919.png&w=2048&q=75",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: false
  },
  {
    id: 14,
    title: "AWS Cloud Practitioner",
    desc: "EC2, S3, Lambda & Serverless",
    rating: 4.6,
    reviews: 456,
    price: 129,
    cat: "devops",
    img: "https://www.geeksforgeeks.org/_next/image?url=https:%2F%2Fmedia.geeksforgeeks.org%2Fimg-practice%2Fprod%2Fcourses%2F570%2FMobile%2FContent%2Fsolution_1722947883.png&w=3840&q=75",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: true
  },
  {
    id: 15,
    title: "Machine Learning 101",
    desc: "Neural Networks, NLP & Computer Vision",
    rating: 4.9,
    reviews: 892,
    price: 149,
    cat: "ai",
    img: "https://wallpaperaccess.com/full/3079572.png",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: true 
  },
  {
    id: 16,
    title: "Go for Backend",
    desc: "Goroutines, Channels & Microservices",
    rating: 4.7,
    reviews: 178,
    price: 79,
    cat: "backend",
    img: "https://101blockchains.com/wp-content/uploads/2025/04/Machine_Learning_Fundamental.png",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: false 
  },
  {
    id: 17,
    title: "MongoDB Atlas",
    desc: "NoSQL Design Patterns & Aggregation",
    rating: 4.5,
    reviews: 156,
    price: 69,
    cat: "databases",
    img:"https://web3.interface-x.org/mongodb-atlas.png",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: false
  },
  {
    id: 18,
    title: "LLM Engineering",
    desc: "Prompt Engineering, RAG & Fine-tuning",
    rating: 4.9, 
    reviews: 534, 
    price: 199, 
    cat: "ai",
    img: "https://www.jellyfishtechnologies.com/wp-content/uploads/2025/06/hire-llm-engineer.webp",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: true 
  },
  {
    id: 19,
    title: "Vue.js 3 Complete",
    desc: "Composition API, Pinia & Nuxt",
    rating: 4.7,
    reviews: 298,price: 79,
    cat: "frontend",
    img: "https://whatpixel.com/images/2016/04/00-featured-vuejs-v2-alpha-release.jpg",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: false
  },
  {
    id: 20,
    title: "System Design",
    desc: "Scalable Architecture & Distributed Systems",
    rating: 4.8,
    reviews: 445,
    price: 149,
    cat: "backend",
    img:"https://substackcdn.com/image/fetch/$s_!ewWb!,w_1200,h_600,c_fill,f_jpg,q_auto:good,fl_progressive:steep,g_auto/https://substack-post-media.s3.amazonaws.com/public/images/b33db2a0-df3a-46a2-b855-b370043edd56_700x394.png",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: true },
  {
    id: 21,
    title: "Redis & Caching",
    desc: "In-Memory Data Structures & Pub/Sub",
    rating: 4.6,
    reviews: 167,
    price: 59,
    cat: "databases",
    img: "https://tse1.mm.bing.net/th/id/OIP.b_XIpXbNmG9VEVthoVMAfwHaCh?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: false
  },
  {
    id: 22,
    title: "CI/CD Pipelines",
    desc: "GitHub Actions, Jenkins & ArgoCD",
    rating: 4.5,
    reviews: 123,
    price: 89,
    cat: "devops",
    img: "https://miro.medium.com/v2/resize:fit:1200/1*WBRCowph3GrOW_-0oiR9RQ.jpeg",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: false 
  },
  {
    id: 23,
    title: "Deep Learning",
    desc: "CNNs, RNNs, Transformers & GANs",
    rating: 4.9,
    reviews: 678,
    price: 179,
    cat: "ai",
    img:"https://static.vecteezy.com/system/resources/previews/023/480/945/large_2x/deep-learning-icon-3d-illustration-from-data-science-collection-creative-deep-learning-3d-icon-for-web-design-templates-infographics-and-more-vector.jpg",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: true },
  {
    id: 24,
    title: "Svelte & SvelteKit",
    desc: "Reactive UI & Full-Stack Framework",
    rating: 4.6,
    reviews: 189,
    price: 69,
    cat: "frontend",
    img: "https://external-preview.redd.it/-hXrN1FWhthiDdNHXBwZdmb6X4HFYoDmFfLXt6yIIDI.jpg?auto=webp&s=6bec3e5594165c6a903e657a975a12ee0ef1f7f6",
     duration: '12 hrs',
    lessons: 18,
    level: 'Intermediate',
    instructor: 'Josuph Kurivela',
    bestseller: false
  },
];

const Body = ({ onAddToCart }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(courses.map((course) => course.cat)))],
    []
  );

  const filteredCourses = courses.filter((course) => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !normalizedQuery ||
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.desc.toLowerCase().includes(normalizedQuery) ||
      course.cat.toLowerCase().includes(normalizedQuery);

    const matchesCategory = selectedCategory === 'All' || course.cat === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-wrapper">
      <section className="hero-section">
        <div className="hero-badge">Next-Gen Coding Courses</div>
        <h1 className="hero-title">
          Master the Art of <span className="gradient-text">Modern Web Development</span>
        </h1>
        <p className="hero-subtitle">
          Accelerate your skills with practical courses built for real projects.
        </p>
      </section>

      <section id="courses" className="search-filter-section">
        <div className="section-heading-row">
          <h2 className="section-heading">Courses</h2>
        </div>

        <div className="search-filter-row">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search for courses, technologies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-search" onClick={() => setSearchQuery('')}>
                ×
              </button>
            )}
          </div>
        </div>

        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <main className="container-wrapper">
        {filteredCourses.length > 0 ? (
          <div className="courses-grid">
            {filteredCourses.map((course) => (
              <Course
                key={course.id}
                image={course.image || course.img}
                title={course.title}
                course={course.desc}
                price={course.price}
                rating={course.rating}
                reviews={course.reviews}
                duration={course.duration}
                lessons={course.lessons}
                level={course.level}
                instructor={course.instructor}
                onBuy={() => onAddToCart?.(course)}
              />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <h3>No courses found</h3>
            <p>Try a different search term or clear the filters.</p>
            <button
              className="reset-search-btn"
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-brand-block">
            <div className="footer-brand">Learnify</div>
            <p className="footer-text">
              Modern web development courses, built for learners who want real product skills.
            </p>
          </div>

          <div>
            <div className="footer-col-title">Explore</div>
            <a href="/#courses" className="footer-link">Courses</a>
            <a href="/#about" className="footer-link">About</a>
            <a href="/login" className="footer-link">Login</a>
            <a href="/register" className="footer-link">Register</a>
          </div>

          <div>
            <div className="footer-col-title">Support</div>
            <a href="mailto:support@learnify.com" className="footer-link">support@learnify.com</a>
            <a href="tel:+1234567890" className="footer-link">+91 98765-43210</a>
            <div className="footer-copy">© 2026 Learnify. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Body;
