import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../client.js';
import RecipeForm from '../ui/RecipeForm.jsx';
import { useToast } from '../components/ToastProvider.jsx';

export default function AddRecipe() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const { push } = useToast();

  async function handleSubmit(values) {
    setSubmitting(true); setError(null);
    const { data, error } = await supabase.from('recipes').insert(values).select().single();
  if (error) { setError(error.message); push('Create failed', { type:'error' }); setSubmitting(false); return; }
  push('Recipe created ✅', { type:'success' });
    navigate(`/recipe/${data.id}`);
  }

  return (
    <main>
      <h2>Add Recipe</h2>
      {error && <p className="error">{error}</p>}
      <RecipeForm onSubmit={handleSubmit} submitting={submitting} />
    </main>
  );
}
