export interface User {
  id: string;
  name: string;
  email: string;
}

// Для створення: усе, крім id — його видає сервер
export type UserPayload = Omit<User, "id">;

// Для оновлення: будь-яке з полів, наприклад лише { name }
export type UserUpdate = Partial<UserPayload>;
