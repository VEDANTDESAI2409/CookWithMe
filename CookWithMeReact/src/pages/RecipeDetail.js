import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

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

function saveFavorites(favorites) {
  localStorage.setItem('recipeAppFavorites', JSON.stringify(favorites));
}

function getOrder() {
  const order = localStorage.getItem('recipeAppOrder');
  return order ? JSON.parse(order) : [];
}

function saveOrder(order) {
  localStorage.setItem('recipeAppOrder', JSON.stringify(order));
}

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    const foundRecipe = RECIPES.find(r => r.id === id);
    setRecipe(foundRecipe);
    setFavorites(getFavorites());
  }, [id]);

  if (!recipe) {
    return <p>Recipe not found.</p>;
  }

  const isFavorite = favorites.includes(recipe.id);

  const toggleFavorite = () => {
    let newFavorites;
    if (isFavorite) {
      newFavorites = favorites.filter(favId => favId !== recipe.id);
    } else {
      newFavorites = [...favorites, recipe.id];
    }
    setFavorites(newFavorites);
    saveFavorites(newFavorites);
  };

  const handleQuantityChange = (ingredient, value) => {
    setQuantities(prev => ({
      ...prev,
      [ingredient]: value
    }));
  };

  const addIngredientsToOrder = () => {
    const order = getOrder();
    const newOrder = [...order];
    Object.entries(quantities).forEach(([ingredient, qty]) => {
      const quantity = parseInt(qty);
      if (quantity > 0) {
        const existingItem = newOrder.find(item => item.name === ingredient);
        if (existingItem) {
          existingItem.quantity += quantity;
        } else {
          newOrder.push({ name: ingredient, quantity, price: 2.99 });
        }
      }
    });
    saveOrder(newOrder);
    setShowOrderForm(false);
    alert('Ingredient order successfully.');
  };

  return (
    <div>
      <img src={recipe.image} alt={recipe.name} />
      <h2>{recipe.name}</h2>
      <div className="labels">
        <span>⏱️ {recipe.preparationTime} mins</span>
        <span>📊 {recipe.difficulty}</span>
      </div>
      <div className="section">
        <h3>Description</h3>
        <p>{recipe.description}</p>
      </div>
      <div className="section">
        <h3>Ingredients</h3>
        <ul className="ingredients-list">
          {recipe.ingredients.map(ing => (
            <li key={ing}>{ing}</li>
          ))}
        </ul>
      </div>
      <button className="btn" onClick={toggleFavorite}>
        {isFavorite ? 'Remove from Favorites ♥' : 'Add to Favorites ♡'}
      </button>
      {!showOrderForm && (
        <button className="btn" style={{ marginLeft: '10px' }} onClick={() => setShowOrderForm(true)}>
          Order Ingredient
        </button>
      )}
      {showOrderForm && (
        <div style={{ marginTop: '1rem' }}>
          <h3>Order Ingredients</h3>
          <form
            className="order-ingredients-form"
            onSubmit={e => {
              e.preventDefault();
              addIngredientsToOrder();
            }}
          >
            {recipe.ingredients.map(ing => (
              <label key={ing}>
                {ing}:
                <input
                  type="number"
                  name="quantity"
                  min="0"
                  max="10"
                  value={quantities[ing] || ''}
                  onChange={e => handleQuantityChange(ing, e.target.value)}
                />
              </label>
            ))}
            <button type="submit" className="btn" style={{ marginTop: '10px' }}>
              Order
            </button>
            <button
              type="button"
              className="btn btn-clear"
              style={{ marginLeft: '10px' }}
              onClick={() => setShowOrderForm(false)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default RecipeDetail;
