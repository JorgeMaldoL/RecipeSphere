import { Routes, Route, Link, Navigate } from 'react-router-dom';
import ShowRecipes from './pages/ShowRecipes.jsx';
import ViewRecipe from './pages/ViewRecipe.jsx';
import AddRecipe from './pages/AddRecipe.jsx';
import EditRecipe from './pages/EditRecipe.jsx';
import EnvBanner from './components/EnvBanner.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Nav />
      <div style={{maxWidth:900, margin:'0 auto'}}>
        <EnvBanner />
      </div>
      <Routes>
        <Route path="/" element={<ShowRecipes />} />
        <Route path="/recipe/:id" element={<ViewRecipe />} />
        <Route path="/new" element={<AddRecipe />} />
        <Route path="/edit/:id" element={<EditRecipe />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
  <footer>RecipeSphere • Built with React + Supabase</footer>
    </div>
  );
}

function Nav() {
  return (
    <nav>
      <ul>
        <li><Link to="/" style={{ fontWeight: 600 }}>RecipeSphere</Link></li>
        <li><Link to="/new" role="button" className="contrast">Add Recipe</Link></li>
      </ul>
    </nav>
  );
}
