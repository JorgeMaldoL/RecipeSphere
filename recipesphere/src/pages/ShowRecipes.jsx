import { useEffect, useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../client.js';

export default function ShowRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError(null);
    const { data, error } = await supabase.from('recipes').select('*').order('created_at', { ascending: false });
    if (error) setError(error.message); else setRecipes(data || []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <main>
      <header style={{display:'flex',flexDirection:'column',gap:'.75rem',marginBottom:'1rem'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:'1rem',flexWrap:'wrap'}}>
          <h2 style={{margin:0}}>All Recipes</h2>
          <Link to="/new" role="button" className="primary">Add Recipe</Link>
        </div>
        <input
          type="search"
          placeholder="Search recipes..."
          value={search}
          onChange={e=>setSearch(e.target.value)}
          style={{maxWidth:'340px'}}
          aria-label="Search recipes"
        />
      </header>
      {loading && <p className="loading">Loading recipes...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && recipes.length === 0 && <div className="empty">No recipes yet. Add your first one!</div>}
      <RecipeGrid recipes={recipes} search={search} />
    </main>
  );
}

function RecipeGrid({ recipes, search }) {
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return recipes;
    return recipes.filter(r =>
      r.name.toLowerCase().includes(term) ||
      r.description.toLowerCase().includes(term)
    );
  }, [recipes, search]);
  return (
    <div className="grid" aria-live="polite">
      {filtered.map(r => <RecipeCard key={r.id} recipe={r} />)}
      {filtered.length === 0 && <div className="empty" style={{gridColumn:'1 / -1'}}>No matches.</div>}
    </div>
  );
}

function RecipeCard({ recipe }) {
  return (
    <article className="card">
      {recipe.imageURL && <img src={recipe.imageURL} alt={recipe.name} loading="lazy" />}
      <h3>{recipe.name}</h3>
      <p style={{flexGrow:1}}>{recipe.description}</p>
      <div style={{display:'flex',gap:'.5rem',flexWrap:'wrap',marginBottom:'.5rem'}}>
        <a href={recipe.url} target="_blank" rel="noopener noreferrer" className="secondary">View Source ↗</a>
      </div>
      <div className="actions">
        <Link to={`/recipe/${recipe.id}`}>View</Link>
        <Link to={`/edit/${recipe.id}`} className="contrast">Edit</Link>
      </div>
    </article>
  );
}
