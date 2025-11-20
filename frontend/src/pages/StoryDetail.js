import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api, { imageUrl } from '../utils/api';
import { useAuth } from '../state/AuthContext';
import Navbar from '../components/Navbar';

export default function StoryDetail() {
	const { id } = useParams();
	const [data, setData] = useState(null);
	const [comment, setComment] = useState('');
	const navigate = useNavigate();
	const { user } = useAuth();

	useEffect(() => { load(); }, [id]);

	async function load() {
		const res = await api.get(`/stories/${id}`);
		setData(res.data);
	}

	async function onComment() {
		if (!user) return navigate('/login');
		await api.post(`/stories/${id}/comments`, { content: comment });
		setComment('');
		await load();
	}

	async function onDelete() {
		await api.delete(`/stories/${id}`);
		navigate('/');
	}

	async function onLike() {
		await api.post(`/stories/${id}/like`);
		await load();
	}

	if (!data) return null;
	const { story, comments } = data;
    const canEdit = user && (user.role === 'admin' || user._id === story.author?._id);

	return (
		
		<div>
			<div><Navbar/></div>
			<h2>{story.title}</h2>
            <p>by traveller {story.author?.name}</p>
			{story.imageUrl && <img src={imageUrl(story.imageUrl)} alt="story" className="hero" />}
			<p>{story.content}</p>
			<p>Location: {story.location || '—'}</p>
			<div style={{ display: 'flex', gap: 8 }}>
				<button className="btn-like" onClick={onLike}>Like ({story.likes?.length || 0})</button>
				{canEdit && <Link to={`/stories/${id}/edit`} className="button-link"><button className="ghost">Edit</button></Link>}
				{canEdit && <button className="btn-danger" onClick={onDelete}>Delete</button>}
			</div>

			<h3>Comments</h3>
			{user && (
				<div>
					<input placeholder="Write a comment" value={comment} onChange={(e) => setComment(e.target.value)} />
					<button onClick={onComment}>Post</button>
				</div>
			)}
			<ul>
				{comments.map((c) => (
					<li key={c._id}>
						<p>{c.content}</p>
						<small>by {c.author?.name}</small>
					</li>
				))}
			</ul>
		</div>
	);
}



