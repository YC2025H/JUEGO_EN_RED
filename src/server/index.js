import { createConnectionService } from './services/ConnectionService.js';
import { createConnectionController } from './controllers/ConnectionController.js';
import { createConnectionRoutes } from './routes/Connection.js';

import { createTimeController } from './controllers/TimeController.js';
import { createTimeRoutes } from './routes/Time.js';

import express from 'express';
import path from 'path';

const connectionService = createConnectionService();
const connectionController = createConnectionController(connectionService);
const connectionRoutes = createConnectionRoutes(connectionController);

const timeController = createTimeController();
const timeRoutes = createTimeRoutes(timeController);

// Servidor
const app = express();
const PORT = 8000;

// Middleware
app.use(express.json());
app.set('json spaces', 2);

app.use(express.static(path.join(import.meta.dirname, '..', '..', 'dist')));
app.use('/api/connected', connectionRoutes);
app.use('/api/time', timeRoutes);

// Log peticiones
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString}] ${req.method} ${req.path}`);
    next();
});

app.use((req, res) => {
    res.status(404).json({error: 'Ruta no encontrada'});
});

app.use((err, req, res, next) => {
    console.log(err.stack);
    res.status(500).json({
        error: 'Internal server error'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});