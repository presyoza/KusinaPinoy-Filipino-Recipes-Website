import React from 'react';
import './RecipeModals.css';

const RecipeModal = ({ recipe, onClose }) => {
  if (!recipe) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>{recipe.title}</h2>
        <img src={recipe.image} alt={recipe.title} className="modal-img" />
        <p><strong>Description:</strong> {recipe.description}</p>
        
        <div className="ingredients-section">
          <h3>Ingredients:</h3>
          <ul>
            {recipe.ingredients?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="instructions-section">
          <h3>Instructions:</h3>
          <ol>
            {recipe.instructions?.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;