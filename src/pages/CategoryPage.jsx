import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { recipes } from '../data/recipes';
import RecipeCard from '../components/RecipeCard';
import RecipeModal from '../components/RecipeModals';

const categoryDescriptions = {
  "sabaw-at-nilaga": "These are warm, comforting dishes typically served with rice, perfect for rainy days and family meals.",
  "adobo-at-guisado": "Savory dishes simmered in sauces that highlight the rich, bold flavors of Filipino cooking.",
  "inihaw-at-prito": "Inihaw is grilled over charcoal, while prito is fried in oil. Both make food tasty and flavorful.",
  "merienda-at-kakanin": "Quick bites or afternoon treats found in streets and markets. Includes both savory and sweet options."
};

const CategoryPage = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const recipeList = recipes[type] || [];
  const title = type.replace(/-/g, ' ').toUpperCase();

  const [hover, setHover] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null); // modal state

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleViewRecipe = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleCloseModal = () => {
    setSelectedRecipe(null);
  };

  return (
    <div className="container" style={{ position: 'relative', minHeight: '90vh', paddingBottom: '4rem' }}>
      
      <div className={`category-header ${isVisible ? 'fade-in-up' : ''}`}>
        <h1>{title}</h1>
        <p style={{ fontSize: '0.9rem', fontStyle: 'italic' }}>
          {categoryDescriptions[type]}
        </p>
      </div>

      <div className={`recipe-cards ${isVisible ? 'fade-in-up-delay' : ''}`}>
        {recipeList.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} onView={handleViewRecipe} />
        ))}
      </div>

      <RecipeModal recipe={selectedRecipe} onClose={handleCloseModal} />

      {/* Back button */}
      <div style={{ 
        position: 'absolute', 
        bottom: '1rem', 
        left: '50%', 
        transform: 'translateX(-50%)',
        width: 'fit-content' 
      }}>
        <button 
          onClick={() => navigate('/categories')}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            padding: '10px 20px',
            fontSize: '1rem',
            cursor: 'pointer',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: hover ? '#fff' : '#ffc107',
            color: hover ? '#000' : '#000',
            boxShadow: '1px 1px 4px rgba(0,0,0,0.3)',
            transition: 'background-color 0.3s ease, color 0.3s ease',
          }}
        >
          ← Back to Food Categories
        </button>
      </div>
    </div>
  );
};

export default CategoryPage;
