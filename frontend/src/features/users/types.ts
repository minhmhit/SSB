export interface UserDTO {
  id: number | string;
  name: string;
  email: string;
  role: "admin" | "driver" | "student";
}

export interface Paginated<T> {
  items: T[];
  total: number;
}


