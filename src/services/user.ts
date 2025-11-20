import { User } from "../types/User";
import { decodeToken, getToken, saveToken } from "./storage";

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL || "http://192.168.5.23:8080";

const getUser = async (): Promise<User> => {
  const token = await getToken();
  if (!token) {
    throw new Error("No token found");
  }

  const userId = await decodeToken().then((data) => data.id);
  const response = await fetch(`${BASE_URL}/users/${userId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  const data = await response.json();

  return data.data;
};

const deleteUser = async (): Promise<void> => {
  const token = await getToken();
  const userId = await decodeToken().then((data) => data.id);
  await fetch(`${BASE_URL}/users/${userId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const updateUser = async (user: Omit<User, "role">): Promise<User> => {
  const token = await getToken();
  const userId = await decodeToken().then((data) => data.id);

  console.log("Updating user:", token);
  console.log("UserId:", userId);

  const response = await fetch(`${BASE_URL}/users/${userId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(user),
  });

  console.log(response);

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ message: "Failed to update user" }));
    throw new Error(error.message || "Failed to update user");
  }

  const data = await response.json();

  console.log("Token: ", data.data.token.token);
  // Se o backend retornar um novo token (quando muda email, por exemplo)
  if (data.data.token) {
    await saveToken(data.data.token.token);
    return data.data;
  }

  return data;
};

export { getUser, deleteUser, updateUser };
