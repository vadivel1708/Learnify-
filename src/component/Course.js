import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Course = ({ id, image, title, course, price, rating, reviews, duration, lessons, level, instructor, onBuy }) => {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (event) => {
    setIsDragging(true);
    event.dataTransfer.effectAllowed = 'copy';
    event.dataTransfer.setData('text/plain', title);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleCardClick = () => {
    navigate(`/course/${id}`);
  };

  return (
    <article
      className={`course-card ${isDragging ? 'dragging' : ''}`}
      onClick={handleCardClick}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div
        className="course-card__image"
        style={{ backgroundImage: `url(${image})` }}
      />

      <div className="course-card__body">
        <div className="course-card__meta">
          <span className="course-card__badge">Bestseller</span>
          <span className="course-card__duration">Updated June 2026</span>
        </div>
        <h3 className="course-card__title">{title}</h3>
        <p className="course-card__subtitle">{course}</p>
        
        <div className="course-card__footer">
          <div className="course-card__rating-group">
            <span className="course-card__rating">{rating} ★</span>
            <span className="course-card__reviews">({reviews} ratings)</span>
          </div>
          <div className="course-card__price">₹{price}</div>
        </div>

        <button 
          className="course-card__cart-btn" 
          onClick={(e) => {
            e.stopPropagation(); // Don't trigger the card's click navigation
            onBuy();
          }}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
};

export default Course;
