import type { Request, Response } from 'express';
import { UserStore } from '../data/data';

export class UserController {
  private userStore: UserStore;

  constructor(userStore: UserStore) {
    this.userStore = userStore;

    this.getAllUsers = this.getAllUsers.bind(this);
    this.createUser = this.createUser.bind(this);
  }

  getAllUsers(req: Request, res: Response): Response {
    const users = this.userStore.getAll();
    return res.status(200).json({
      data: users,
      count: users.length
    });
  }

  createUser(req: Request, res: Response): Response {
    const { name, email, age } = req.body as { name?: string; email?: string; age?: number };

    if (!isNonEmptyString(name) || !isNonEmptyString(email)) {
      return res.status(400).json({
        message: 'Informe name e email validos.'
      });
    }

    const parsedAge = parseAge(age);
    if (parsedAge === null || parsedAge === undefined) {
      return res.status(400).json({
        message: 'Informe age valido.'
      });
    }

    const existingUser = this.userStore.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({
        message: 'E-mail ja cadastrado.'
      });
    }

    const user = this.userStore.add({ name: name.trim(), email: email.trim(), age: parsedAge });
    return res.status(201).json({
      message: 'Usuario cadastrado com sucesso.',
      data: user
    });
  }
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function parseAge(value: unknown): number | null | undefined {
  if (value === undefined) {
    return undefined;
  }

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    return null;
  }

  return parsed;
}
