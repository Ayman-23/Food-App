import React from 'react';
import './FoodCard.css'; // we’ll style it nicely

export default function FoodCard({ food }) {
  // Map images to food names
  const images = {
    Burger: 'https://www.foodandwine.com/thmb/XE8ubzwObCIgMw7qJ9CsqUZocNM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/MSG-Smash-Burger-FT-RECIPE0124-d9682401f3554ef683e24311abdf342b.jpg',
    Pizza: 'https://www.lacuisinedufarfadet.fr/wp-content/uploads/2025/06/Recette-authentique-de-pizza-provencale-maison-768x512.jpg',
    Pasta: 'https://www.sharmispassions.com/wp-content/uploads/2015/12/alfredopasta5.jpg',
  };

  const imageUrl = images[food.name] || 'https://via.placeholder.com/150';

  return (
    <div className="food-card">
      <img src={imageUrl} alt={food.name} />
      <h3>{food.name}</h3>
      <p>{food.description}</p>
      <p className="price">${food.price}</p>
      {food.is_available ? (
        <span className="available">Available</span>
      ) : (
        <span className="unavailable">Not Available</span>
      )}
    </div>
  );
}
