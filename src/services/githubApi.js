const BASE_URL = "https://api.github.com/users/";

export async function fetchGithubUser(username) {
  const response = await fetch(`${BASE_URL}${username.trim()}`);
  const data = await response.json();

  if (!response.ok || data.message === "Not Found") {
    throw new Error("No results");
  }

  return data;
}