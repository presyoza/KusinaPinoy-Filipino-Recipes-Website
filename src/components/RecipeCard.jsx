import React from 'react';

const RecipeCard = ({ recipe, onView }) => {
  return (
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.title} className="recipe-img" />
      <h3>{recipe.title}</h3>
      <p>{recipe.description}</p>
      <button onClick={() => onView(recipe)}>View Recipe</button>
    </div>
  );
};

export default RecipeCard;
