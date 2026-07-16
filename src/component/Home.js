import React from 'react';
import Landpage from './Landpage';

const Home = ({ onAddToCart }) => {
  return (
    <div>
      <Landpage onAddToCart={onAddToCart} />
    </div>
  );
};

export default Home;