import express from 'express';

const app = express();

app.get('/', (request, response) => {
    response.json({
        'sei dentro': true
    })
})

app.listen(3000, (error) => {
    if (error){
        console.log('errore nel caricamento del server');
        
    } else {
        console.log('Messo in ascolto del server');
        
    }
})
