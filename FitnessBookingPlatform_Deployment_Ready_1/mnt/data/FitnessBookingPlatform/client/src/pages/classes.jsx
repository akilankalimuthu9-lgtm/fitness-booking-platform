import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/classes')
      .then((response) => {
        setClasses(Array.isArray(response.data) ? response.data : []);
      })
      .catch((err) => {
        console.error('Classes error:', err);
        setError('Unable to load classes. Please try again.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ maxWidth: '1000px', margin: '60px auto', padding: '20px' }}>
      <h1>Fitness Classes</h1>

      {loading && <p>Loading classes...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && classes.length === 0 && (
        <p>No fitness classes available yet.</p>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px'
      }}>
        {classes.map((fitnessClass) => (
          <div key={fitnessClass.id || fitnessClass._id}
            style={{
              padding: '20px',
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
            <h2>{fitnessClass.name}</h2>
            <p>Trainer: {fitnessClass.trainer}</p>
            <p>Price: ₹{fitnessClass.price}</p>
            <button onClick={() => alert(`You selected ${fitnessClass.name}`)}>
              Book Class
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}