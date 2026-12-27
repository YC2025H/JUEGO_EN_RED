export function createPlayerService() {

    const players = new Map();

    function addPlayer(nickname, character) {

        if (players.has(nickname)) {
            return false;
        }
        
        if (players.size >= 2) {
            return null;
        }

        const player = {
            nickname: nickname,
            character: character,
            food: 0
        };

        players.set(nickname, player);

        return player;
    }

    function getPlayers() {
        return Array.from(players.values());
    }

    function updatePlayer(nickname, character, food) {

        const player = players.get(nickname);

        if (!player) {
            return null;
        }

        player.character = character;
        player.food = food;

        return player;
    }

    function deletePlayer(nickname) {

        if (!players.has(nickname)) {
            return false;
        }

        players.delete(nickname);

        return true;
    }

    return { addPlayer, getPlayers, updatePlayer, deletePlayer };
}