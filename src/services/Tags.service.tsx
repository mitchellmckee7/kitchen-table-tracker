import type { CreateTagPayload, Tag } from "../models/ITag";

const baseUrl = "https://i5jyyj6c4h.execute-api.us-east-2.amazonaws.com/Dev/games";

// Creates a new tag for the given gameId
export async function createTag(payload: CreateTagPayload): Promise<Tag> {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Failed to create tag (HTTP ${response.status})`);
  }

  return response.json();
}

// Fetches the given Tag by ID
export async function getTags(tagId: number) {
  try {
    const params = new URLSearchParams({ metagameId: tagId.toString() });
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

// Deletes the given Tag
export async function deleteTag(tagId: number) {
  try {
    const params = new URLSearchParams({ gameId: tagId.toString() });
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