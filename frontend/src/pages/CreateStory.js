import { useState } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function CreateStory() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    try {
      setError('');
      const form = new FormData();
      form.append('title', title);
      form.append('content', content);
      form.append('location', location);
      if (imageFile) form.append('image', imageFile);
      const res = await api.post('/stories', form, { headers: { 'Content-Type': 'multipart/form-data' } });
      navigate(`/stories/${res.data._id}`);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create story');
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      overflowX: 'hidden'
    }}>
      <Navbar />
      <div style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start', // move form upwards
        paddingTop: '3rem', // space from navbar
        paddingBottom: '2rem'
      }}>
        <form
          onSubmit={onSubmit}
          style={{
            width: '100%',
            maxWidth: '500px',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}
        >
          <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Create Story</h2>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            required
            style={{ padding: '0.75rem', fontSize: '1rem' }}
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            style={{ fontSize: '1rem' }}
          />
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location (optional)"
            style={{ padding: '0.75rem', fontSize: '1rem' }}
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Content"
            rows={6}
            required
            style={{ padding: '0.75rem', fontSize: '1rem' }}
          />
          <button
            type="submit"
            style={{
              padding: '0.75rem',
              fontSize: '1rem',
              cursor: 'pointer'
            }}
          >
            Publish
          </button>
          {error && <p style={{ color: 'crimson', fontSize: '0.95rem' }}>{error}</p>}
        </form>
      </div>
    </div>
  );
}
