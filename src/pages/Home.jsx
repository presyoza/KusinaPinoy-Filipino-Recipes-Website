import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="page-section">
      <h1>Welcome to KusinaPinoy!</h1>
      <p style={{ fontStyle: 'italic' }}>Your go-to spot for timeless Filipino recipes made easy.</p>
      <p style={{ fontStyle: 'italic' }}>Choose your favorite category and get cooking!</p>
      <button onClick={() => navigate('/categories')}>Choose Food Category</button>
    </div>
  );
};

export default Home;
