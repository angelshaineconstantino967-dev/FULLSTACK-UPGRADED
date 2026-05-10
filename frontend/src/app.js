import React, { useState } from 'react';
import { registerUser } from './services/api';

function App() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await registerUser(formData);
        setMessage(result.message);
    };

    return (
        <div className="App">
            <h1>Create Account</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Name" onChange={e => setFormData({...formData, name: e.target.value})} />
                <input type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
                <input type="password" placeholder="Password" onChange={e => setFormData({...formData, password: e.target.value})} />
                <button type="submit">Register</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}

export default App;