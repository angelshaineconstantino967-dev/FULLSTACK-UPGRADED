const express = require('express');
const cors = require('cors'); // Added CORS for frontend communication
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors()); // Allows your React app to talk to this server
app.use(express.json());

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server flying on port ${PORT}`));