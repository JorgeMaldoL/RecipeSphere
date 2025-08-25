import { useState, useEffect } from 'react';
const requiredFields = ['name','url','description'];

export default function RecipeForm({ initialValues, onSubmit, submitting }) {
  const [values, setValues] = useState(() => ({
    name: '',
    url: '',
    description: '',
    imageURL: ''
  }));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setValues({
        name: initialValues.name || '',
        url: initialValues.url || '',
        description: initialValues.description || '',
        imageURL: initialValues.imageURL || ''
      });
    }
  }, [initialValues]);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues(v => ({ ...v, [name]: value }));
  }

  function validate(v = values) {
    const errs = {};
    for (const f of requiredFields) {
      if (!v[f] || !v[f].trim()) errs[f] = 'Required';
    }
    if (v.url && !/^https?:\/\//i.test(v.url)) errs.url = 'Must start with http:// or https://';
    if (v.imageURL && !/^https?:\/\//i.test(v.imageURL)) errs.imageURL = 'Must be a valid URL';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;
    await onSubmit({
      name: values.name.trim(),
      url: values.url.trim(),
      description: values.description.trim(),
      imageURL: values.imageURL.trim() || null
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field-group">
        <label>Name *</label>
        <input name="name" value={values.name} onChange={handleChange} required maxLength={140} />
        {errors.name && <div className="error">{errors.name}</div>}
      </div>
      <div className="field-group">
        <label>Source URL *</label>
        <input name="url" value={values.url} onChange={handleChange} required placeholder="https://" />
        {errors.url && <div className="error">{errors.url}</div>}
      </div>
      <div className="field-group">
        <label>Description *</label>
        <textarea name="description" rows={5} value={values.description} onChange={handleChange} required />
        {errors.description && <div className="error">{errors.description}</div>}
      </div>
      <div className="field-group">
        <label>Image URL</label>
        <input name="imageURL" value={values.imageURL} onChange={handleChange} placeholder="https://" />
        {errors.imageURL && <div className="error">{errors.imageURL}</div>}
      </div>
      <button type="submit" disabled={submitting}>{submitting ? 'Saving...' : 'Save'}</button>
    </form>
  );
}
