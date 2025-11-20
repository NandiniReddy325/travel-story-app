import { useAuth } from '../state/AuthContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api, { imageUrl } from '../utils/api';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [avatar, setAvatar] = useState(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  if (!user) return null;

  async function handleSave() {
    setSaving(true);
    try {
      const form = new FormData();
      if (name) form.append('name', name);
      if (avatar) form.append('avatar', avatar);

      const res = await api.put('/users/me/profile', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setUser(res.data);
      navigate('/'); // ✅ redirect to home after saving
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="stack-md">
      <Navbar /> {/* ✅ Navbar stays visible */}
      <div className="stack-md" style={{ maxWidth: 500, margin: '0 auto' }}>
        <h2 style={{ marginTop: 0 }}>My Profile</h2>
        <div className="row" style={{ gap: 16 }}>
          <img
            src={
              imageUrl(user.avatarUrl) ||
              'https://api.dicebear.com/9.x/initials/svg?seed=' +
                encodeURIComponent(user.name)
            }
            alt="avatar"
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              border: '1px solid var(--border)',
            }}
          />
          <div style={{ flex: 1 }}>
            <label>Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} />
            <label>Change avatar</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setAvatar(e.target.files?.[0] || null)}
            />
          </div>
        </div>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Role:</strong> {user.role}
        </p>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <button className="ghost" onClick={() => navigate('/')}>
            Cancel
          </button>
          <button disabled={saving} onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
