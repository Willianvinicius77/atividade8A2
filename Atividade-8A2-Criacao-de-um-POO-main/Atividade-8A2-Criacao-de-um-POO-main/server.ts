import cors from 'cors';
import express from 'express';
import path from 'path';
import { UserStore } from './src/data/data';
import { UserController } from './src/controllers/userController';

const app = express();
const HOST = process.env.HOST || 'localhost';
const PORT = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/hello', (req, res) => {
  res.status(200).send('Hello World!');
});

const userStore = new UserStore();
const userController = new UserController(userStore);

app.get('/api/users', userController.getAllUsers);
app.post('/api/users', userController.createUser);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Servidor rodando em http://${HOST}:${PORT}`);
});
