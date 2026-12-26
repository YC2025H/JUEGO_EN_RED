import express from 'express';

export function createTimeRoutes(TimeController) {

    const router = express.Router();

    router.get('/', TimeController.getTime);

    return router;
}