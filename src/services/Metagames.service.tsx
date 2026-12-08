import type { CreateMetagamePayload } from "../models/IMetagame";

const baseUrl = "https://i5jyyj6c4h.execute-api.us-east-2.amazonaws.com/Dev/metagames";

// ----- Crud Operations for Metagames Table -----

// CREATE: Create a new Metagame with the given name
export async function createMetagame(name: string) {
    const response = await fetch(
        `${baseUrl}`, {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify({"name":name}),
    })
        .then((response) => {
        if (!response.ok) throw new Error('Network response failed');
        return response.json();
        })
        .catch((error) => {
        console.error('Error:', error);
        });

    return await response;
}

// READ: Fetch All Metagames
export async function getMetagames() {
    const response = await fetch(baseUrl);

    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return await response.json();
}

// UPDATE: Update the Metagame (name, description, color, image, etc...)
export async function updateMetagame(metagameId: number, metagameBody: CreateMetagamePayload) {
    const response = await fetch(
        `${baseUrl}/${metagameId}`, {
        method: 'PATCH',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify(metagameBody),
    })
        .then((response) => {
        if (!response.ok) throw new Error('Network response failed');
        return response.json();
        })
        .catch((error) => {
        console.error('Error:', error);
        });

    return await response;
}

// DELETE: Delete the given Metagame
export async function deleteMetagame(metagameId: number) {
    const response = await fetch(
        `${baseUrl}/${metagameId}`, {
        method: 'DELETE',
        headers: {
        'Content-Type': 'application/json',
        }
    })
        .then((response) => {
        if (!response.ok) throw new Error('Network response failed');
        return response.json();
        })
        .catch((error) => {
        console.error('Error:', error);
        });

    return await response;
}

// Metagames INNER JOIN ON Games WHERE Metagames.id = Games.MetagameId
// Get all the games that belong in the given meta
export async function getGamesInMeta(metagameId: number) {
    const response = await fetch(`${baseUrl}/${encodeURIComponent(metagameId)}`);

    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return await response.json();
}

