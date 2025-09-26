// import express from 'express'
// import { PORT , HOST , PerformQuery , getConnection } from './config/db.js'

// const app = express()

// app.get('/', async (req, res) => {
//     try{
//         const query = "select name from products"
//         const result = await PerformQuery(query , [])
//         res.send(result)
//     }
//     catch(error){
//         res.status(500).send("Data fetch Error")
//     }
// })

// app.listen(PORT,()=>{
//     console.log(`Server in Running State : http://localhost:${PORT} `)
// })

import express from "express";
import api from "./routes/router.js";
import { HOST, PORT, PerformQuery, getConnection } from "./config/db.js";

const app = express();

// app.get("/products", async (req, res) => {
//   try {
//     let query = "select id , name from products";
//     const params = [];
//     const search = req.query.search;
//     if (search) {
//       query += " where name like ?";
//       params.push(`%${search}%`);
//     }
//     const result = await PerformQuery(query, params);
//     res.send(result);
//   } catch (error) {
//     res.status(500).send("data fetch error");
//   }
// });

app.use("/api", api);

app.listen(PORT, () => {
  console.log(`Server in Running State : http://localhost:${PORT}`);
});
