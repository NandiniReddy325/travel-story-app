import { useEffect, useState } from 'react';
import api from '../utils/api';

export default function MyLikes() {
  const [stories, setStories] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    async function loadLikes() {
      const res = await api.get(`/users/${user._id}/likes`);
      setStories(res.data);
    }
    loadLikes();
  }, [user._id]);

  return (
    <div>
      <h2>My Likes</h2>
      {stories.length === 0 && <p>You haven’t liked any stories yet.</p>}
      {stories.map(story => (
        <div key={story._id} style={{ border: '1px solid #ccc', margin: '1rem 0', padding: '1rem' }}>
          <h3>{story.title}</h3>
          <p>{story.content}</p>
        </div>
      ))}
    </div>
  );
}
