export class User {
  id: number;
  name: string;
  email: string;
  age: number;

  constructor({ id, name, email, age }: {
    id: number;
    name: string;
    email: string;
    age: number;
  }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.age = age;
  }
}

export class UserStore {
  private users: User[] = [];
  private nextId = 1;

  getAll(): User[] {
    return this.users;
  }

  findById(id: number): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  findByEmail(email: string): User | undefined {
    const normalized = email.toLowerCase();
    return this.users.find((user) => user.email.toLowerCase() === normalized);
  }

  add({ name, email, age }: { name: string; email: string; age: number }): User {
    const user = new User({
      id: this.nextId++,
      name,
      email,
      age
    });

    this.users.push(user);
    return user;
  }
}
