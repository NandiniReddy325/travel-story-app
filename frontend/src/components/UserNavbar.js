import { Link } from 'react-router-dom';

export default function UserNavbar() {
  return (
    <nav style={{ padding: '1rem', background: '#eee', display: 'flex', gap: '1rem' }}>
      <Link to="/user/mystories">My Stories</Link>
      <Link to="/user/mylikes">My Likes</Link>
    </nav>
  );
}
