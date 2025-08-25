import { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { supabase } from '../client.js';
import { useToast } from '../components/ToastProvider.jsx';

export default function ViewRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { push } = useToast();

  const load = useCallback(async () => {
    setLoading(true); setError(null);
    const { data, error } = await supabase.from('recipes').select('*').eq('id', id).single();
    if (error) setError(error.message); else setRecipe(data);
    setLoading(false);
  }, [id]);

  useEffect(() => { load(); }, [load]);

  async function handleDelete() {
    if (!confirm('Delete this recipe? This cannot be undone.')) return;
    setDeleting(true);
  const { error } = await supabase.from('recipes').delete().eq('id', id);
  if (error) { push('Delete failed: ' + error.message, { type:'error' }); setDeleting(false); } else { push('Recipe deleted', { type:'success' }); navigate('/'); }
  }

  return (
    <main>
      {loading && <p className="loading">Loading recipe...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && !recipe && <p className="error">Recipe not found.</p>}
      {recipe && (
        <div className="recipe-detail">
          <header style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:'1rem'}}>
            <div>
              <h2 style={{margin:'0 0 .25rem'}}>{recipe.name}</h2>
              <p style={{margin:'0 0 1rem'}}><a href={recipe.url} target="_blank" rel="noopener noreferrer">Open original ↗</a></p>
            </div>
            <div style={{display:'flex',gap:'.5rem'}}>
              <Link to={`/edit/${recipe.id}`} role="button" className="contrast">Edit</Link>
              <button onClick={handleDelete} className="danger" disabled={deleting}>{deleting ? 'Deleting...' : 'Delete'}</button>
            </div>
          </header>
          {recipe.imageURL && <img src={recipe.imageURL} alt="Dish" style={{maxWidth:'480px',width:'100%',borderRadius:'1rem',marginBottom:'1rem'}} />}
          <p style={{fontSize:'1.05rem',lineHeight:1.5}}>{recipe.description}</p>
          <p style={{marginTop:'2rem'}}><Link to="/">← Back to list</Link></p>
        </div>
      )}
    </main>
  );
}
