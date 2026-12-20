import { useState } from 'react';
import api from '../../services/api.js';
import StatusAlert from '../common/StatusAlert.jsx';

const emptyForm = { name: '', description: '' };

function CategoryManager({ categories, onRefresh }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const startEdit = (category) => {
    setEditingId(category.id);
    setForm({ name: category.name, description: category.description || '' });
    setStatus({ type: '', message: '' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    setStatus({ type: '', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    setSaving(true);
    try {
      const payload = { name: form.name.trim(), description: form.description.trim() };
      if (editingId) {
        await api.updateCategory(editingId, payload);
        setStatus({ type: 'success', message: 'Category updated.' });
      } else {
        await api.createCategory(payload);
        setStatus({ type: 'success', message: 'Category created.' });
      }
      cancelEdit();
      await onRefresh();
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Could not save category.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (category) => {
    if (!window.confirm(`Delete category "${category.name}"?`)) return;
    setStatus({ type: '', message: '' });
    try {
      await api.deleteCategory(category.id);
      setStatus({ type: 'success', message: 'Category deleted.' });
      if (editingId === category.id) cancelEdit();
      await onRefresh();
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Could not delete category.' });
    }
  };

  return (
    <div className="card-surface p-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h5 className="mb-0">Category Management</h5>
        <span className="text-muted-custom small">{categories.length} category(s)</span>
      </div>

      <StatusAlert status={status} />

      <form onSubmit={handleSubmit} className="row g-3 mb-4 border-bottom pb-4">
        <div className="col-md-4">
          <label className="form-label">Name</label>
          <input
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Description</label>
          <input
            name="description"
            className="form-control"
            value={form.description}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-2 d-flex align-items-end gap-2 mb-1">
          <button className="btn btn-brand w-100" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Update' : 'Add'}
          </button>
          {editingId && (
            <button type="button" className="btn btn-outline-secondary" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-sm align-middle mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td>{category.name}</td>
                <td>{category.description || '—'}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => startEdit(category)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(category)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CategoryManager;
