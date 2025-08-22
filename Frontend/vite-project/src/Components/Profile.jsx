import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    fetch('http://localhost:3000/auth', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setError(data.error);
          localStorage.removeItem('token');
          navigate('/login');
        } else {
          setUser(data);
        }
      })
      .catch(err => {
        setError('Something went wrong',err);
        localStorage.removeItem('token');
        navigate('/login');
      });
  }, [navigate]);

  if (error) return <p>{error}</p>;
  if (!user) return <p>Loading...</p>;

  return (
    <div className="profile-container">
        <div className='profile'>
      <h1>Welcome, {user.name}!</h1>
      <p>Email: {user.email}</p>
      <button onClick={() => {
        localStorage.removeItem('token');
        navigate('/');
      }}>Logout</button>
      </div>
    </div>
  );
};
export default Profile;
