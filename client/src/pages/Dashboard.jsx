import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { getTasks, createTask } from '../api/taskApi';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', dueDate: '' });

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data || []);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Could not load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createTask(form);
      setForm({ title: '', description: '', dueDate: '' });
      setShowForm(false);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to create task');
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden', backgroundColor: '#f4f6f9' }}>
      <Sidebar />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        
        <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }}>
          <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ color: '#333' }}>Your Dashboard Tasks 📋</h2>
              <button onClick={() => setShowForm(!showForm)} style={{ padding: '8px 16px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                {showForm ? 'Cancel' : '+ New Task'}
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleCreate} style={{ padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px', marginBottom: '20px' }}>
                <input name="title" placeholder="Task title" value={form.title} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ccc' }} />
                <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} style={{ width: '100%', padding: '8px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ccc' }} />
                <input name="dueDate" type="date" value={form.dueDate} onChange={handleChange} style={{ padding: '8px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ccc' }} />
                <button type="submit" style={{ padding: '8px 16px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Create Task</button>
              </form>
            )}

            {loading && <p style={{ color: '#007bff', fontWeight: 'bold' }}>Loading your workspace...</p>}

            {error && (
              <div style={{ padding: '15px', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '4px', marginBottom: '20px' }}>
                <strong>Error:</strong> {error}
              </div>
            )}

            {!loading && !error && tasks.length === 0 && (
              <p style={{ color: '#666' }}>No tasks found. Click "+ New Task" to create one!</p>
            )}

            {!loading && !error && tasks.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                {tasks.map((task) => (
                  <div key={task._id} style={{ padding: '15px', borderRadius: '8px', borderLeft: task.status === 'Completed' ? '5px solid #28a745' : '5px solid #ffc107', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', backgroundColor: '#fafafa' }}>
                    <h3 style={{ margin: '0 0 10px 0', color: '#222' }}>{task.title}</h3>
                    <p style={{ color: '#555', fontSize: '14px', margin: '0 0 15px 0' }}>{task.description}</p>
                    <span style={{ fontSize: '12px', padding: '3px 8px', borderRadius: '12px', backgroundColor: task.status === 'Completed' ? '#d4edda' : '#fff3cd', color: task.status === 'Completed' ? '#155724' : '#856404', fontWeight: 'bold' }}>
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;