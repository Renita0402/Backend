import http from 'http';
import logic from './logic.js';
import greet from './greet.js';

const port = 3000;

const app = http.createServer();

logic();

console.log(greet("Renita"))

app.listen(port, () => {
    console.log(`Server Running on http://localhost:${port}`);
});