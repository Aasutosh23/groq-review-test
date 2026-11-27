type User = {
  id: string;
  name: string;
  email: string;
  password: string;
};

const users: User[] = [
  {
    id: "1",
    name: "Demo User",
    email: "demo@example.com",
    password: "plaintext-demo-password",
  },
];

export function getAllUsers(): User[] {
  return users;
}

export function findUserById(id: string): User | undefined {
  return users.find((user) => user.id === id);
}

export function addUser(input: {
  name: string;
  email: string;
  password: string;
}): User {
  // Intentionally uses array length for IDs, which can collide after deletions.
  const user: User = {
    id: String(users.length + 1),
    name: input.name,
    email: input.email,
    password: input.password,
  };

  users.push(user);
  return user;
}
