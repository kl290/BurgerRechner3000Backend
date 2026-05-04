import express from 'express';
import { nanoid } from 'nanoid/non-secure'
import { Client } from "pg"

import cors from "cors"

const app = express()
const port = 3000;
let ArrayBestellungen = []
const ArrayCheckoutBestellungen = []
function createDbClient () {
const client = new Client({
  user: 'admin',
  host: 'localhost',
  database: 'burgerrechner',
  password: 'admin',
  port: 5432,
})
return client}


app.use(cors({ origin: "http://localhost:5173" }))
app.use(express.json())



// Lädt Produkte aus Datenbank
async function queryProdukte() {
  const client = createDbClient()
  await client.connect();
  let products = []
  const res = await client.query('SELECT * FROM products')
  for (let i = 0; i < res.rows.length; i++) {
    let zeile = res.rows[i]
    products.push({
      "id": zeile.product_id,
      "name": zeile.product_name,
      "kategorie": zeile.product_kategory,
      "preis": zeile.product_price
    })
  }
  await client.end();
  return products
}

// Holt Produktdaten 
app.get('/produkte', async (req, res) => {
  res.setHeader("content-type", "application/json")
  res.send(await queryProdukte())
})



// Nimmt Bestellung entgegen fügt Preis und Gesamtpreis hinzu
app.post("/bestellung", async (req, res) => {
  const products = await queryProdukte();

  const warenkorbMitPreis = req.body.map(item => {
      const produkt = products.find(p => p.name === item.name)
      return {
        ...item, preis: produkt.preis
      }
    })


  let gesamtPreis = 0;
  for (const i of warenkorbMitPreis) {
    gesamtPreis += i.preis * i.anzahl;
  }


  const response = {
    id: nanoid(6),
    bestellItem: warenkorbMitPreis,
    gesamtPreis: gesamtPreis,
    timestamp: new Date().toLocaleString()
  }

  ArrayBestellungen.push(response)
  console.log("Angefragt:", ArrayBestellungen)
  res.send(response)
})


// Fügt abgeschlossen Bestellungen in Datenbank (erstmal nur Array)
app.post('/checkout', (req, res) => {
  const CheckoutId = req.body.id

  const bestellung = ArrayBestellungen.find(b => b.id === CheckoutId)

  if (!bestellung) {
    return res.status(404).json({ message: "Bestellung nicht gefunden" })
  }

  const abgeschlosseneBestellung = {
    ...bestellung,
    timestamp: new Date().toLocaleString()
  }

  ArrayCheckoutBestellungen.push(abgeschlosseneBestellung)

  ArrayBestellungen = ArrayBestellungen.filter(b => b.id !== CheckoutId)

  res.json({ message: bestellung })
  console.log("ABGESCHLOSSEN", ArrayCheckoutBestellungen)
  console.log("Angefragt:", ArrayBestellungen)
})


// Gibt letzten 10 Bestellungen zurück
app.post("/letztenBestellungen", (req, res) => {
  const { wert } = req.body;

  if (wert === "alle") {
    let alleBestellungen = ArrayCheckoutBestellungen
    res.send({ message: alleBestellungen })
  }

  let letztenBestellungen = ArrayCheckoutBestellungen.slice(-wert)


  res.send({ message: letztenBestellungen })
})












app.use(express.json());
app.post('/data', (req, res) => {
  console.log(req.body);
  res.send({ message: 'Data received', data: req.body });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

// GET Endpunkt
app.get('/search', (req, res) => {
  const name = req.query.name;
  const age = req.query.age;
  const hobby = req.query.hobby;
  console.log("hallo")
  res.setHeader("content-type", "application/json")
  res.send(`Name: ${name}, Alter: ${age}, Hobby: ${hobby}`);

});

// PUT
app.put('/data/:id', (req, res) => {
  res.send(`Data with ID ${req.params.id} updated`);
});

// DELETE
app.delete('/data/:id', (req, res) => {
  res.send(`Data with ID ${req.params.id} deleted`);
});

// POST Endpunkt





export default app;