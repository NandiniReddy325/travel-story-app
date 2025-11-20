import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function MyStories() {
  const [stories, setStories] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    async function loadStories() {
      const res = await api.get(`/users/${user._id}/stories`);
      setStories(res.data);
    }
    loadStories();
  }, [user._id]);

  return (
    <div>
      <h2>My Stories</h2>
      {stories.length === 0 && <p>You haven’t published any stories yet.</p>}
      {stories.map(story => (
        <div key={story._id} style={{ border: '1px solid #ccc', margin: '1rem 0', padding: '1rem' }}>
          <h3>{story.title}</h3>
          <p>{story.content}</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to={`/stories/${story._id}/edit`} className="button-link"><button className="ghost">Edit</button></Link>
            <Link to={`/stories/${story._id}`} className="button-link"><button>Open</button></Link>
          </div>
        </div>
      ))}
    </div>
  );
}
