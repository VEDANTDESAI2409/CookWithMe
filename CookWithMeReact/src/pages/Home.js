import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RECIPES = [
  {
    id: "1",
    name: "Pasta Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, pancetta, and pepper.",
    ingredients: ["200g spaghetti", "100g pancetta", "2 eggs", "50g Parmesan cheese", "Black pepper", "Salt"],
    preparationTime: 20,
    difficulty: "Medium",
    image: "images/pasta.jpg"
  },
  {
    id: "2",
    name: "Grilled Cheese Sandwich",
    description: "A golden, crispy sandwich with gooey melted cheese inside.",
    ingredients: ["2 slices of bread", "2 slices cheddar cheese", "Butter"],
    preparationTime: 10,
    difficulty: "Easy",
    image: "images/grilledcheese.jpg"
  },
  {
    id: "3",
    name: "Ramen Bowl",
    description: "Japanese noodle soup with a flavorful broth and toppings.",
    ingredients: ["1 ramen noodle pack", "2 boiled eggs", "1 cup chicken broth", "Spring onions", "Soy sauce", "Nori", "Mushrooms"],
    preparationTime: 30,
    difficulty: "Medium",
    image: "images/ramen.jpg"
  },
  {
    id: "4",
    name: "Avocado Toast",
    description: "A healthy, quick breakfast made with mashed avocado on toasted bread.",
    ingredients: ["2 slices of bread", "1 avocado", "Salt", "Pepper", "Lemon juice", "Chili flakes"],
    preparationTime: 8,
    difficulty: "Easy",
    image: "images/avocadotoast.jpg"
  },
  {
    id: "5",
    name: "Strawberry Cheesecake",
    description: "A rich and creamy dessert topped with fresh strawberries.",
    ingredients: ["200g digestive biscuits", "100g butter", "300g cream cheese", "200ml whipped cream", "Strawberries", "Sugar", "Vanilla extract"],
    preparationTime: 60,
    difficulty: "Hard",
    image: "images/cheesecake.jpg"
  },
  {
    id: "6",
    name: "Greek Salad",
    description: "A refreshing salad with cucumber, tomato, and feta cheese.",
    ingredients: ["1 cucumber", "4 tomatoes", "1 red onion", "100g feta cheese", "Olives", "Olive oil", "Salt"],
    preparationTime: 15,
    difficulty: "Easy",
    image: "images/salad.jpg"
  },
  {
    id: "7",
    name: "Chocolate Soufflé",
    description: "A decadent chocolate dessert that's fluffy and light.",
    ingredients: ["100g dark chocolate", "4 eggs", "50g butter", "50g sugar", "20g flour", "Vanilla extract"],
    preparationTime: 45,
    difficulty: "Hard",
    image: "images/dessert.jpg"
  }
];

function getFavorites() {
  const fav = localStorage.getItem('recipeAppFavorites');
  return fav ? JSON.parse(fav) : [];
}

const Home = () => {
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const handleRecipeClick = (id) => {
    navigate(`/recipe/${id}`);
  };

  return (
    <div>
      <h1>Recipes</h1>
      <ul className="recipe-list">
        {RECIPES.map(recipe => {
          const isFavorite = favorites.includes(recipe.id);
          let difficultyClass = '';
          switch (recipe.difficulty.toLowerCase()) {
            case 'easy':
              difficultyClass = 'difficulty-easy';
              break;
            case 'medium':
              difficultyClass = 'difficulty-medium';
              break;
            case 'hard':
              difficultyClass = 'difficulty-hard';
              break;
            default:
              break;
          }
          return (
            <li key={recipe.id} onClick={() => handleRecipeClick(recipe.id)} style={{cursor: 'pointer'}}>
              <img src={recipe.image} alt={recipe.name} />
              <div className="recipe-info">
                <p className="recipe-name">{recipe.name}</p>
                <p className="recipe-subtitle">
                  {recipe.preparationTime} mins | <span className={difficultyClass}>{recipe.difficulty}</span>
                </p>
              </div>
              {isFavorite && <span className="favorite-icon">♥</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Home;
