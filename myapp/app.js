import express from 'express';
import { nanoid } from 'nanoid/non-secure'
import { Pool } from "pg"
import cors from "cors"

const app = express()
const port = 3000

const pool = new Pool({
  user: 'admin',
  host: 'localhost',
  database: 'burgerrechner',
  password: 'admin',
  port: 5432,
})

app.use(cors({ origin: "http://localhost:5173" }))
app.use(express.json())


app.get("/produkte", async (req, res) => {
  const result = await pool.query("SELECT * FROM products")
  res.json(result.rows)
})


app.get("/produkte/:id", async (req, res) => {
  const dbRes = await pool.query(
    "SELECT * FROM products WHERE id = $1",
    [req.params.id]
  )
  res.json(dbRes.rows[0])
})


app.get("/id", async (req, res) => {
  const result = nanoid(6)
  res.json(result)
})


app.post("/bestellung", async (req, res) => {
  console.log(req.body)

  const result = await pool.query("SELECT * FROM products")
  const einzelnesItem = result.rows

  const items_mit_preis = Object.entries(req.body.items).map(([name, anzahl]) => {
    const produkt = einzelnesItem.find(p => p.name === name)

    return {
      name,
      anzahl,
      product_id: produkt.id,
      price: produkt.price
    }
  })

  let gesamtPreis = 0
  for (const i of items_mit_preis) {
    gesamtPreis += i.price * i.anzahl
  }

  await pool.query(
    `INSERT INTO orders (id, ordered_at, total_price, status)
     VALUES ($1, NOW(), $2, $3)
     ON CONFLICT (id)
     DO UPDATE SET total_price = $2`,
    [
      req.body.id,
      gesamtPreis,
      "in Bearbeitung"
    ]
  )

  for (const item of items_mit_preis) {
    await pool.query(
      `INSERT INTO order_items (order_id, product_id, quantity, price_at_order_time)
       VALUES ($1, $2, $3, $4)`,
      [
        req.body.id,
        item.product_id,
        item.anzahl,
        item.price
      ]
    )
  }

  res.send({
    id: req.body.id,
    total_price: gesamtPreis,
    status: "in Bearbeitung",
    items: items_mit_preis
  })
})


app.post('/checkout', async (req, res) => {
  console.log(req.body)
  const CheckoutId = req.body.order_id

  await pool.query(
    `UPDATE orders
   SET status = 'abgeschlossen',
   ordered_at = $2
   WHERE id = $1`,
    [CheckoutId,
      new Date()
    ]
  )
})


app.post("/letztenBestellungen", async (req, res) => {

  const anzahl = req.body.anzahl

  if (anzahl !== "alle") {

    const result = await pool.query(`SELECT
    o.id AS order_id,
    o.ordered_at,
    o.total_price,
    o.status,

    JSON_AGG(
      JSON_BUILD_OBJECT(
        'product_id', p.id,
        'name', p.name,
        'quantity', oi.quantity,
        'price_at_order_time', oi.price_at_order_time
      )
    ) AS products

  FROM orders o
  JOIN order_items oi ON oi.order_id = o.id
  JOIN products p ON p.id = oi.product_id

  WHERE o.status = 'abgeschlossen'

  GROUP BY o.id, o.ordered_at, o.total_price, o.status

  ORDER BY o.ordered_at DESC
  LIMIT $1;`, [anzahl]
    )
    return res.json({ message: result.rows })
  }

  const result = await pool.query(`SELECT * FROM orders WHERE status = 'abgeschlossen' ORDER BY ordered_at DESC`)
  return res.json({ message: result.rows })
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