import type { CreateGamePayload, Game } from "../models/IGame";

const baseUrl = "https://i5jyyj6c4h.execute-api.us-east-2.amazonaws.com/Dev/games";

// ----- CRUD Operations for the Games Table -----

// CREATE: Creates a new Game for the given metagame
export async function createGame(payload: CreateGamePayload): Promise<Game> {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Failed to create game (HTTP ${response.status})`);
  }

  return response.json();
}

// READ: Gets all games in the database
export async function getGames() {
    const response = await fetch(baseUrl);

    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return await response.json();
}

// UPDATE: Update the given game (winner, date, length, etc...)
export async function updateGame(gameId: number, payload: CreateGamePayload): Promise<Game> {
  const response = await fetch(`${baseUrl}/${gameId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Failed to create game (HTTP ${response.status})`);
  }

  return response.json();
}

// DELETE: Deletes the given gameId
export async function deleteGame(gameId: number): Promise<Game> {
  const response = await fetch(`${baseUrl}/${gameId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to create game (HTTP ${response.status})`);
  }

  return response.json();
}