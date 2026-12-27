import express from 'express';

export function createPlayerRoutes(PlayerController) {

    const router = express.Router();

    router.post('/', PlayerController.register);
    router.get('/', PlayerController.getPlayers);
    router.put('/:nickname', PlayerController.update);
    router.delete('/:nickname', PlayerController.remove);

    return router;
}