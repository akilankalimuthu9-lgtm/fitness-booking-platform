
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedClass, setSelectedClass] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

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

  const handleBooking = async (e) => {
    e.preventDefault();
    setMessage('');
    setSubmitting(true);

    try {
      const response = await api.post('/bookings', {
        name,
        email,
        date,
        className: selectedClass.name
      });

      setMessage(response.data.message || 'Booking successful!');
      setName('');
      setEmail('');
      setDate('');
    } catch (err) {
      console.error('Booking error:', err);
      setMessage(
        err.response?.data?.message || 'Booking failed. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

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
          <div
            key={fitnessClass.id || fitnessClass._id}
            style={{
              padding: '20px',
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}
          >
            <h2>{fitnessClass.name}</h2>
            <p>Trainer: {fitnessClass.trainer}</p>
            <p>Price: ₹{fitnessClass.price}</p>

            <button onClick={() => {
              setSelectedClass(fitnessClass);
              setMessage('');
            }}>
              Book Class
            </button>
          </div>
        ))}
      </div>

      {selectedClass && (
        <div style={{
          maxWidth: '450px',
          margin: '30px auto',
          padding: '25px',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.15)'
        }}>
          <h2>Book {selectedClass.name}</h2>
          <p>Trainer: {selectedClass.trainer}</p>
          <p>Price: ₹{selectedClass.price}</p>

          <form onSubmit={handleBooking}>
            <div style={{ marginBottom: '15px' }}>
              <label>Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label>Booking Date</label>
              <input
                type="date"
                value={date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDate(e.target.value)}
                required
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
              />
            </div>

            <button type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Booking'}
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedClass(null);
                setMessage('');
              }}
              style={{ marginLeft: '10px' }}
            >
              Cancel
            </button>
          </form>

          {message && (
            <p style={{ marginTop: '15px' }}>{message}</p>
          )}
        </div>
      )}
    </div>
  );
}
