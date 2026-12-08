const baseUrl = "https://i5jyyj6c4h.execute-api.us-east-2.amazonaws.com/Dev/metagames";

// Create a new Metagame with the given name
export async function createMetagame(name: string) {
  try {
    const response = await fetch(`${baseUrl}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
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

// Fetches the metagame matching the given name via query string parameter
export async function getMetagame(name: string) {
  try {
    const params = new URLSearchParams({ name: name.trim() });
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
