import express, { json } from "express";
import mysql from "mysql2/promise";
import "dotenv/config";
import cors from "cors";

const database = await mysql.createConnection({
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
});

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173"],
  }),
);

//Kód ide, a kettő közé
app.get("/test", async (req, res) => {
  try {
    const [results] = await database.query(
      //get helyén query egyébként execute
      "SELECT text FROM testing WHERE id = 1",
    );
    res.status(200).send(results[0]);
    console.log("Test text queried.");
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
});

app.patch("/test", async (req, res) => {
  try {
    const text = req.body.text;
    const [results] = await database.execute(
      //get helyén query egyébként execute
      "UPDATE testing SET text = ? WHERE id = 1",
      [text],
    );
    res.status(200).send(results);
    console.log("Test text modified.");
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
});

app.listen(3300, () => {
  console.log("Server started.");
});
