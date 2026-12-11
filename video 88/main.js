// import { createServer } from 'node:http';

// const hostname = '127.0.0.1';
// const port = 3000;

// const server = createServer((req, res) => {
//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'text/plain');
//     res.end('kjfklaj??? \n');
// });

// server.listen(port, hostname, () => {
//     console.log(`Server running at http://${hostname}:${port}/`);
// });
//nodemon main.js this auto reloads server to maintain changes across files
//express has more capabilities than node:http
//app.get, app.post, or applput, or app.delete(path, handler)
import express from "express"
const app = express()
const port = 3000
app.use(express.static('public'))
// the above one serves static files all inside the public folder

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
//request parameters and queries
app.get('/about', (req, res) => {
    res.send('Hello about!')
})

app.get('/contact', (req, res) => {
    res.send('Hello contact!')
})
app.get('/blog', (req, res) => {
    res.send('Hello blog!')
})
// app.get('/blog/intro-to-js', (req, res) => {
//     res.send('Hello intor to blog of js!')
// })
// app.get('/blog/python', (req, res) => {
//     res.send('Hello intor to blog of js!')
// })
//making such many endpoints would make the project very large and with many endpoints 

// the new one for the /blog/...
// the slug helps you obtain the parameters
// slug is a parameter
// app.get('/blog/:slug', (req, res) => {
//     // logic to fetch {slug} from the db
//     res.send(`Hello ${req.params.slug}`);
// })
// app.get('/blog/:slug/:second', (req, res) => {
//     // logic to fetch {slug} from the db
//     res.send(`Hello ${req.params.slug} and ${req.params.second}`);
//     // console.log(req.params)
//     console.log(req.query)
// })
//  req.params gives the parameters object
// req.query gives the query object

// serving static files
