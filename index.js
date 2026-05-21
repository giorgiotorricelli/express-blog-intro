import express from 'express';

const articles = [
    {
        id: 1,
        titolo: 'Vacanza ad Algero',
        contenuto: 'Sono andata ad Algero in compagnia di uno straniero',
        immagine: 'algero-img.jpg',
        tags: ['mare', 'sole', 'spiaggia']
    },
    {
        id: 2,
        titolo: 'Passeggiata in città',
        contenuto: 'Un pomeriggio tra vicoli e caffè, senza una meta precisa.',
        immagine: 'passeggiata-citta-img.jpg',
        tags: ['città', 'cultura', 'cammino']
    },
    {
        id: 3,
        titolo: 'Ricetta della nonna',
        contenuto: 'Ho provato una nuova ricetta di pasta fatta in casa con erbe aromatiche.',
        immagine: 'ricetta-nonna-img.jpg',
        tags: ['cibo', 'tradizione', 'cucina']
    },
    {
        id: 4,
        titolo: 'Lettura estiva',
        contenuto: "Sto terminando un libro avvincente sotto l'ombra di un albero.",
        immagine: 'lettura-img.jpg',
        tags: ['libri', 'estate', 'relax']
    },
    {
        id: 5,
        titolo: 'Allenamento mattutino',
        contenuto: "La corsa all'alba mi ha dato energia per tutta la giornata.",
        immagine: 'corsa-mattutina-img.jpeg',
        tags: ['sport', 'salute', 'motivazione']
    }
];

const app = express();

app.use(express.static('public/imgs'));

app.get('/', (request, response) => {
    response.type('html').send('<p>Server del mio blog</p>');
})

app.get('/bacheca', (response, request) => {
    request.json(
        articles.map(article => {
            return {
                ...article,
                immagine: `http://localhost:3000/${article.immagine}`
            }
        })
    )
})

app.listen(3000, (error) => {
    if (error) {
        console.log('errore nel caricamento del server');

    } else {
        console.log('Messo in ascolto del server');

    }
})
