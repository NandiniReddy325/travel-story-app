import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../state/AuthContext';
import Navbar from '../components/Navbar';

export default function Login() {
	const { login } = useAuth();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const navigate = useNavigate();
	const location = useLocation();
	const from = location.state?.from?.pathname || '/';

	async function onSubmit(e) {
		e.preventDefault();
		try {
			setError('');
			await login(email, password);
			navigate(from, { replace: true });
		} catch (err) {
			setError(err?.response?.data?.message || 'Login failed');
		}
	}

	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				minHeight: '100vh',
				width: '100%',
				overflowX: 'hidden', // prevent side scroll
				background: '#f4f6f8',
			}}
		>
			<Navbar />

			<div
				style={{
					flex: 1,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					padding: '2rem',
				}}
			>
				<h2 style={{ marginBottom: '1.5rem' }}>Login</h2>

				<form
					onSubmit={onSubmit}
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: '1rem',
						width: '100%',
						maxWidth: '360px', // reduce width (no huge inputs)
					}}
				>
					<input
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder="Email"
						type="email"
						required
						style={{
							padding: '0.75rem',
							fontSize: '1rem',
							border: '1px solid #ccc',
							borderRadius: '6px',
						}}
					/>
					<input
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder="Password"
						type="password"
						required
						style={{
							padding: '0.75rem',
							fontSize: '1rem',
							border: '1px solid #ccc',
							borderRadius: '6px',
						}}
					/>
					<button
						type="submit"
						style={{
							padding: '0.75rem',
							fontSize: '1rem',
							background: '#007bff',
							color: '#fff',
							border: 'none',
							borderRadius: '6px',
							cursor: 'pointer',
						}}
					>
						Login
					</button>
					{error && <p style={{ color: 'crimson' }}>{error}</p>}
				</form>

				<p style={{ marginTop: '1rem' }}>
					Don't have an account? <Link to="/register">Register</Link>
				</p>
			</div>
		</div>
	);
}
