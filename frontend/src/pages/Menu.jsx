import { useEffect, useState } from 'react';
import { getAllFoods } from '../api/foodApi';
import FoodCard from '../components/FoodCard/FoodCard';

export default function Menu() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    async function fetchFoods() {
      const data = await getAllFoods();
      setFoods(data);
    }
    fetchFoods();
  }, []);

  return (
    <div className="menu-page">
      <h2>Menu 🍽️</h2>
      <div className="food-list">
        {foods.map(food => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </div>
  );
}
