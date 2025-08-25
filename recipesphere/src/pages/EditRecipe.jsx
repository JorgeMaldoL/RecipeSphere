import { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../client.js';
import RecipeForm from '../ui/RecipeForm.jsx';
import { useToast } from '../components/ToastProvider.jsx';

export default function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const { push } = useToast();

  const load = useCallback(async () => {
    setLoading(true); setError(null);
    const { data, error } = await supabase.from('recipes').select('*').eq('id', id).single();
    if (error) setError(error.message); else setInitial(data);
    setLoading(false);
  }, [id]);

  useEffect(() => { load(); }, [load]);

  async function handleSubmit(values) {
    setSubmitting(true); setError(null);
    const { error } = await supabase.from('recipes').update(values).eq('id', id);
  if (error) { setError(error.message); push('Update failed', { type:'error' }); setSubmitting(false); return; }
  push('Recipe updated ✔️', { type:'success' });
    navigate(`/recipe/${id}`);
  }

  return (
    <main>
      <h2>Edit Recipe</h2>
      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && initial && <RecipeForm initialValues={initial} onSubmit={handleSubmit} submitting={submitting} />}
    </main>
  );
}
