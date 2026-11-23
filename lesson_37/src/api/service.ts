import type { User, UserPayload, UserUpdate } from "@/types/user";

const API = `https://6af1f8e942c6561ced38dcd0.mockapi.io/users`;
const contentType = {
  "Content-type": "application/json",
};

// <T> — тип, який поверне сервер; його вказуємо під час виклику
const request = async <T>(url: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(response.statusText);
  return response.json();
};

export const service = {
  getAll: () => request<User[]>(API),
  getById: (id: string) => request<User>(`${API}/${id}`),
  delete: (id: string) => request<User>(`${API}/${id}`, { method: `DELETE` }),
  put: (id: string, payload: UserUpdate) =>
    request<User>(`${API}/${id}`, {
      method: `PUT`,
      body: JSON.stringify(payload),
      headers: contentType,
    }),
  post: (payload: UserPayload) =>
    request<User>(API, {
      method: `POST`,
      body: JSON.stringify(payload),
      headers: contentType,
    }),
};
