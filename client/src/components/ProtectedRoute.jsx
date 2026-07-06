import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  // 1. Jab tak page check kar raha hai ke token hai ya nahi, tab tak loading dikhayein
  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>Loading...</div>;
  }

  // 2. Agar user logged in nahi hai, to navigate kar ke use '/login' par bhej dein
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. Agar user logged in hai, to use page (dashboard) access karne dein
  return children;
};

export default ProtectedRoute;