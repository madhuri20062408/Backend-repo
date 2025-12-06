import express from 'express';

const app = express();

app.use(express.json());


app.get('/get-users', (req, res) => {
    res.send("api success........");
});

app.post('/add-user', (req, res) => {
    let data = req.body;
    console.log("Received data:", data);
    res.send("data added");
});

app.listen(4000, () => {
    console.log("server running at 4000");
});
