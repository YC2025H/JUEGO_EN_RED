export function createPlayerController(PlayerService) {

    function register(req, res) {

        const nickname = req.body.nickname;
        const character = req.body.character;

        if (!nickname || !character) {
            return res.status(400).json({
                error: 'Falta el nickname o el character'
            });
        }

        const player = PlayerService.addPlayer(nickname, character);

        if (player === false) {
            return res.status(409).json({
                error: 'Ese nickname ya está registrado'
            });
        }

        if (player === null) {
            return res.status(400).json({
                error: 'La partida ya tiene 2 jugadores'
            });
        }

        res.status(201).json(player);
    }

    function getPlayers(req, res) {

        const players = PlayerService.getPlayers();

        res.status(200).json(players);
    }

    function update(req, res) {

        const nickname = req.params.nickname;
        const character = req.body.character;
        const food = req.body.food;

        if (!character || food < 0) {
            return res.status(400).json({
                error: 'Datos del jugador no válidos'
            });
        }

        const player = PlayerService.updatePlayer(nickname, character, food);

        if (player === null) {
            return res.status(404).json({
                error: 'Jugador no encontrado'
            });
        }

        res.status(200).json(player);
    }
    
    function remove(req, res) {

        const nickname = req.params.nickname;

        const deleted = PlayerService.deletePlayer(nickname);

        if (!deleted) {
            return res.status(404).json({
                error: 'Jugador no encontrado'
            });
        }

        res.status(200).json({
            message: 'Jugador eliminado correctamente'
        });
    }

    return { register, getPlayers, update, remove };
}