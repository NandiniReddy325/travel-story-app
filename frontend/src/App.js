import { Routes, Route, Navigate } from 'react-router-dom';
import Footer from './components/Footer';
import Login from './pages/Login';
import Register from './pages/Register';
import StoryList from './pages/StoryList';
import StoryDetail from './pages/StoryDetail';
import CreateStory from './pages/CreateStory';
import EditStory from './pages/EditStory';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import UserPage from './pages/UserPage';
import MyStories from './pages/MyStories';
import MyLikes from './pages/MyLikes';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';

export default function App() {
  return (
    <div className="app">
      <main style={{ minHeight: '80vh', padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<StoryList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/stories/:id" element={<StoryDetail />} />
          <Route path="/create" element={<ProtectedRoute><CreateStory /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/stories/:id/edit" element={<ProtectedRoute><EditStory /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/user" element={<UserPage />} />
          <Route path="/mystories" element={<MyStories />} />
          <Route path="/mylikes" element={<MyLikes />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
