import { useEffect, useState } from 'react';
import FoodCard from '../components/FoodCard/FoodCard';
import { getAllFoods } from '../api/foodApi';
import './Home.css';

export default function Home() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    async function fetchFoods() {
      const data = await getAllFoods();
      setFoods(data);
    }
    fetchFoods();
  }, []);

  return (
    <div className="home">
      <h1>Welcome to Daizy's Food Shop 🍕</h1>
      <div className="food-list">
        {foods.length === 0 ? (
          <p>Loading foods...</p>
        ) : (
          foods.map(food => <FoodCard key={food.id} food={food} />)
        )}
      </div>
    </div>
  );
}
