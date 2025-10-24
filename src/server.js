//const express =require('express');
import express from 'express';

const app = express();

const port = 8000;

app.get("/", (req, res) => {
    res.send('<h1>Hello!</h1>');
})

app.listen(port, ()=>{
    console.log(`Listening on http://localhost:${port}`);
})