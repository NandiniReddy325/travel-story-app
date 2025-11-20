import { useState, useEffect } from 'react';
import api from '../utils/api';
import UserNavbar from '../components/UserNavbar';

export default function UserPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <UserNavbar />
      <div style={{ flex: 1, padding: '2rem' }}>
        {/* React Router will render MyStories or MyLikes here */}
      </div>
    </div>
  );
}
