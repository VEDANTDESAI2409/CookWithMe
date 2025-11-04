# CookWithMeReact

This is a React version of the CookWithMe app rebuilt without Firebase.

## Setup

1. Ensure you have Node.js and npm installed.

2. Install dependencies:

```bash
npm install react react-dom react-router-dom
```

3. Start the development server:

```bash
npm start
```

4. The app will be available at `http://localhost:3000`.

## Project Structure

- `src/App.js`: Main app with routing.
- `src/components/Navbar.js`: Navigation bar component.
- `src/pages/Home.js`: Recipe list page.
- `src/pages/Favorites.js`: Favorites page.
- `src/pages/Order.js`: Order page.
- `src/pages/RecipeDetail.js`: Recipe detail page.
- `src/components/Navbar.css`: Navbar styles.
- `src/styles.css`: Main styles (copy from original project).

## Notes

- The app uses localStorage to persist favorites and order data.
- Images are loaded from the `public/images` folder; ensure to copy the images folder to `public` in the React project.
