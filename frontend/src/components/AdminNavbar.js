import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../state/AuthContext';

export default function AdminNavbar() {
    const { user, logout } = useAuth();
    return (
        <nav className="space-between" style={{ padding: 12 }}>
            <Link to="/" style={{ fontWeight: 700, color: 'var(--text)' }}>Travel Stories</Link>
            <div className="row">
                <NavLink to="/">Home</NavLink>
                {user && <NavLink to="/profile">Profile</NavLink>}
                {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
                {!user ? (
                    <>
                        <NavLink to="/login">Login</NavLink>
                        <NavLink to="/register">Register</NavLink>
                    </>
                ) : (
                    <button className="ghost" onClick={logout}>Logout</button>
                )}
            </div>
        </nav>
    );
}


