import {Client} from "pg"

const client = new Client({
  user: 'admin',
  host: 'localhost',
  database: 'burgerrechner',
  password: 'admin',
  port: 5432,
});

async function run() {
  await client.connect();
  const res = await client.query('SELECT * FROM products');
  for (let i = 0; i < res.rows.length; i++) {
    console.log(res.rows[i].product_price)
  }
  await client.end();
}

run().catch(console.error);   