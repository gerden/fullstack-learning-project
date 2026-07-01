import express, { Request, Response } from 'express';

const app = express();

app.get('/', (req: Request, res: Response) => {
    res.send('Hello, world — the server is running!');
});

app.listen(3000, '127.0.0.1', () => {
    console.log('Server running on http://127.0.0.1:3000');
});
