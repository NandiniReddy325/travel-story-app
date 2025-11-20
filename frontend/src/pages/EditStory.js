import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../utils/api';
import Navbar from '../components/Navbar';

export default function EditStory() {
	const { id } = useParams();
	const [title, setTitle] = useState('');
	const [content, setContent] = useState('');
	const [location, setLocation] = useState('');
	const [error, setError] = useState('');
	const navigate = useNavigate();

	useEffect(() => { (async () => {
		const res = await api.get(`/stories/${id}`);
		const s = res.data.story;
		setTitle(s.title || '');
		setContent(s.content || '');
		setLocation(s.location || '');
	})(); }, [id]);

	async function onSubmit(e) {
		e.preventDefault();
		try {
			setError('');
			await api.put(`/stories/${id}`, { title, content, location });
			navigate(`/stories/${id}`);
		} catch (err) {
			setError(err?.response?.data?.message || 'Failed to update story');
		}
	}

	return (
		<div style={{ maxWidth: 640, margin: '1rem auto' }}>
			<div><Navbar/></div>
			<h2>Edit Story</h2>
			<form onSubmit={onSubmit}>
				<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
				<input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location (optional)" />
				<textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" rows={8} required />
				<button type="submit">Save Changes</button>
				{error && <p style={{ color: 'crimson' }}>{error}</p>}
			</form>
		</div>
	);
}


