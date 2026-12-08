import type { CreateGamePayload, Game } from "../models/IGame";

const baseUrl = "https://i5jyyj6c4h.execute-api.us-east-2.amazonaws.com/Dev/games";

// Creates a new Game for the given metagame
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

// Fetches all games for the given metagame
export async function getGames(metagameId: number) {
  try {
    const params = new URLSearchParams({ metagameId: metagameId.toString() });
    const response = await fetch(`${baseUrl}?${params.toString()}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Network response failed");
    }

    return await response.json();
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}

// Deletes the given game
export async function deleteGame(gameId: number) {
  try {
    const params = new URLSearchParams({ gameId: gameId.toString() });
    const response = await fetch(`${baseUrl}?${params.toString()}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Network response failed");
    }

    return await response.json();
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}