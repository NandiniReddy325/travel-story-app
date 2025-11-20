import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { imageUrl } from '../utils/api';
import Navbar from '../components/Navbar';
import { useAuth } from '../state/AuthContext';

export default function StoryList() {
	const [stories, setStories] = useState([]);
	const [q, setQ] = useState('');
	const { user } = useAuth(); 

	useEffect(() => {
		if (user) {
			load(); 
		}
	}, [user]);

	async function load() {
		const res = await api.get('/stories', { params: { q } });
		setStories(res.data);
	}

	const featured = [
		{ title: 'Goa, India', img: '/images/goa.jpg' },
		{ title: 'Paris, France', img: '/images/paris.jpg' },
		{ title: 'New York, USA', img: '/images/new-york.jpg' },
	];

	return (
		<div className="stack-md">
			<div><Navbar/></div>

			{/* Featured section - always visible */}
			<section className="stack-md">
				<h2>Featured Places</h2>
				<ul className="grid-cards">
					{featured.map((f, i) => (
						<li key={i} className="card story-card">
							<div className="thumb">
								<img src={f.img} alt={f.title} />
							</div>
							<h3>{f.title}</h3>
							<p>Popular with travelers worldwide</p>
						</li>
					))}
				</ul>
			</section>

			{/* ✅ Latest Stories - only visible if logged in */}
			{user ? (
				<>
					<h2>Latest Stories</h2>
					<div className="row">
						<input
							placeholder="Search title"
							value={q}
							onChange={(e) => setQ(e.target.value)}
						/>
						<button onClick={load}>Search</button>
					</div>
					<ul className="grid-cards">
						{stories.map((s) => (
							<li key={s._id} className="card story-card">
								<Link
									to={`/stories/${s._id}`}
									style={{ textDecoration: 'none', color: 'inherit' }}
								>
									<div className={`thumb ${s.imageUrl ? '' : 'placeholder'}`}>
										{s.imageUrl ? (
											<img src={imageUrl(s.imageUrl)} alt={s.title} />
										) : (
											<span>No image</span>
										)}
									</div>
									<h3>{s.title}</h3>
                                <p>by traveller {s.author?.name || 'Unknown'}</p>
								</Link>
							</li>
						))}
					</ul>
				</>
			) : (
				<p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '1.1rem' }}>
					 Please <Link to="/login">log in</Link> to view the latest stories.
				</p>
			)}
		</div>
	);
}
