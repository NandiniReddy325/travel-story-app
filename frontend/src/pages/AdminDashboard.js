import { useEffect, useState } from 'react';
import api from '../utils/api';
import AdminNavbar from '../components/AdminNavbar';

export default function AdminDashboard() {
	const [users, setUsers] = useState([]);
	const [stories, setStories] = useState([]);

	useEffect(() => { load(); }, []);

	async function load() {
		const [usersRes, storiesRes] = await Promise.all([
			api.get('/users'),
			api.get('/stories')
		]);
		setUsers(usersRes.data);
		setStories(storiesRes.data);
	}

	async function onRoleChange(id, role) {
		await api.put(`/users/${id}`, { role });
		await load();
	}

	async function onDeleteUser(id) {
		await api.delete(`/users/${id}`);
		await load();
	}

	async function onDeleteStory(id) {
		await api.delete(`/stories/${id}`);
		await load();
	}

	return (
		<div>
			<div><AdminNavbar/></div>
		<div>
			<h2>Admin Dashboard</h2>
			<h3>Users</h3>
			<table>
				<thead>
					<tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr>
				</thead>
				<tbody>
					{users.map(u => (
						<tr key={u._id}>
							<td>{u.name}</td>
							<td>{u.email}</td>
							<td>
								<select value={u.role} onChange={(e) => onRoleChange(u._id, e.target.value)}>
									<option value="user">user</option>
									<option value="admin">admin</option>
								</select>
							</td>
							<td><button className="ghost" onClick={() => onDeleteUser(u._id)}>Delete</button></td>
						</tr>
					))}
				</tbody>
			</table>

			<h3>Stories</h3>
			<table>
				<thead>
					<tr><th>Title</th><th>Author</th><th>Actions</th></tr>
				</thead>
				<tbody>
					{stories.map(s => (
						<tr key={s._id}>
							<td>{s.title}</td>
							<td>{s.author?.name || 'Unknown'}</td>
							<td><button className="ghost" onClick={() => onDeleteStory(s._id)}>Delete</button></td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
		</div>
	);
}



