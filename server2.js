import { createServer } from 'http';

const PORT = process.env.PORT

const users = [
    { id: 1, name: 'John' },
    { id: 2, name: 'Jane' },
    { id: 3, name: 'Jack' },
    { id: 4, name: 'Jill' },
];

const server = createServer((req, res) => {
    if (req.url === '/api/users' && req.method === 'GET') {
        res.setHeader('Content-Type', 'application/json')
        res.write(JSON.stringify(users));
        res.end();
    
    } else if(req.url.match(/\/api\/users\/\d+/) && req.method === 'GET') {
        res.setHeader('Content-Type', 'application/json') 
        res.write(JSON.stringify({ id:1, name: 'john' }));

        res.end();
    }else {
        res.setHeader('Content-Type', 'application/json')
       
        res.write(JSON.stringify({ message: 'Route not found' }));
         req.statusCode = 404;
        res.end();
    }
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})