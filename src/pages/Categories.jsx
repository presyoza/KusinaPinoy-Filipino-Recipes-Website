import React from 'react';
import { useNavigate } from 'react-router-dom';

const Categories = () => {
  const navigate = useNavigate();
  return (
    <div
      className="page-section"
      style={{
        height: '100vh',            
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',        
        gap: '2rem',
        padding: '0 2rem',
      }}
    >
      <div style={{ width: '60%' }}>
        <h1 style={{ margin: 0, padding: 0 }}>FOOD RECIPE CATEGORIES</h1>
        <p style={{ textAlign: 'justify', marginTop: '8px', marginLeft: '150px', padding: 0, fontStyle: 'italic' }}>
          Explore the rich and diverse flavors of Filipino cuisine through these main categories. Each type highlights unique cooking methods and traditional tastes that have been passed down through generations.
        </p>
      </div>
      <div style={{ width: '30%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <button onClick={() => navigate('/category/sabaw-at-nilaga')}>SABAW AT NILAGA</button>
        <button onClick={() => navigate('/category/adobo-at-guisado')}>ADOBO AT GUISADO</button>
        <button onClick={() => navigate('/category/inihaw-at-prito')}>INIHAW AT PRITO</button>
        <button onClick={() => navigate('/category/merienda-at-kakanin')}>MERIENDA AT KAKANIN</button>
      </div>
    </div>
  );
};

export default Categories;
