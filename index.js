import express from 'express';

const app = express();

app.listen(3000, (error) => {
    if (error){
        console.log('errore nel caricamento del server');
        
    } else {
        console.log('Messo in ascolto del server');
        
    }
})
