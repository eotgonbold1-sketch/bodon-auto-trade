import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../contexts/DataContext';

const AuthGuard = ({ children }) => {
  const { isLoggedIn } = useData();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) {
      console.log('User not logged in, redirecting to login');
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  // If not logged in, don't render anything (will redirect)
  if (!isLoggedIn) {
    return null;
  }

  return children;
};

export default AuthGuard;
