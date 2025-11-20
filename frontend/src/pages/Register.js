import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../state/AuthContext';
import Navbar from '../components/Navbar';

export default function Register() {
	const { register } = useAuth();
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [role, setRole] = useState('user');
	const navigate = useNavigate();

	async function onSubmit(e) {
		e.preventDefault();
		try {
			setError('');
			const u = await register({ name, email, password, role });
			navigate(u.role === 'admin' ? '/admin' : '/', { replace: true });
		} catch (err) {
			setError(err?.response?.data?.message || 'Registration failed');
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
				<h2 style={{ marginBottom: '1.5rem' }}>Register</h2>

				<form
					onSubmit={onSubmit}
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: '1rem',
						width: '100%',
						maxWidth: '360px', // reduce width like login
					}}
				>
					<input
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder="Name"
						required
						style={{
							padding: '0.75rem',
							fontSize: '1rem',
							border: '1px solid #ccc',
							borderRadius: '6px',
						}}
					/>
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
					<select
						value={role}
						onChange={(e) => setRole(e.target.value)}
						style={{
							padding: '0.75rem',
							fontSize: '1rem',
							border: '1px solid #ccc',
							borderRadius: '6px',
						}}
					>
						<option value="user">User</option>
						<option value="admin">Admin</option>
					</select>
					<button
						type="submit"
						style={{
							padding: '0.75rem',
							fontSize: '1rem',
							background: '#28a745',
							color: '#fff',
							border: 'none',
							borderRadius: '6px',
							cursor: 'pointer',
						}}
					>
						Create account
					</button>
					{error && <p style={{ color: 'crimson' }}>{error}</p>}
				</form>

				<p style={{ marginTop: '1rem' }}>
					Already have an account? <Link to="/login">Login</Link>
				</p>
			</div>
		</div>
	);
}
