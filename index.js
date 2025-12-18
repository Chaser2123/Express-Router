import express from 'express';
import http from 'http';

const port = process.env.PORT || 4000

const app = express();
http.createServer(app);

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));


app.get('/', (req, res) => {
    res.sendFile('public/index.html', { root: '.' });
})

app.get('/user', (req, res) => {
    res.send('Welcome to the user page <br> <a href="/">to home</a>')
})

app.post('/pie', (req, res) => {
    const pie = req.body.pie;
    res.send(`You selected: ${pie} pie! <br> <a href="/pie/${pie}pie">to page</a>`)
})

app.get('/:pieType', (req, res) => {
    let type = req.params.type;
    type = type.replace('pie', '');
    res.send(`This is the ${type} pie page! <br> <a href="/">to home</a>`);
});

app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`)
})