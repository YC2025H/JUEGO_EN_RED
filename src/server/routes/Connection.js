import express from 'express';


export function createConnectionRoutes(ConnectionController) {
    const router = express.Router();

    router.post('/', ConnectionController.heartbeat);

    return router;
}