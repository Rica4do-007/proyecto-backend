require('dotenv').config(); // Primero: carga el .env antes de usar process.env
const path = require('path');
const cors = require('cors');
const express = require('express');
const conectarDB = require('./src/config/db');

const app = express();
const landingPage = path.join(__dirname, 'public', 'pages', 'index.html');

// 1. Conexión a MongoDB
conectarDB();

// 2. Rutas de los módulos
const authRoutes = require('./src/routes/authRoutes');
const tasksRoutes = require('./src/routes/tasksRoutes');
const videosRoutes = require('./src/routes/videosRoutes');

// 3. Middlewares
app.use(cors());
// Límite mayor a los 100kb por defecto: las rutinas guardan imágenes reducidas en base64
app.use(express.json({ limit: '5mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// 4. Página principal y ruta de salud
app.get('/', (req, res) => {
  res.sendFile(landingPage);
});

app.get('/app/health', (req, res) => {
  res.json({ status: 'ok' });
});

// 5. Rutas de la API
app.use('/app/auth', authRoutes);     // registro, login, perfil, borrar cuenta
app.use('/app/tasks', tasksRoutes);   // CRUD de rutinas (workouts)
app.use('/app/videos', videosRoutes); // biblioteca de videos

// 6. Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({ error: true, message: 'Ruta no encontrada' });
});

// 7. Manejo de errores generales (por ejemplo JSON mal formado o body demasiado grande)
app.use((err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    error: true,
    message: status === 413 ? 'Request too large' : status === 400 ? 'Invalid request body' : 'Server error'
  });
});

// 8. Encender el servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
