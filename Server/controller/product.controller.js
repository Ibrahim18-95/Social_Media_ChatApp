import { PerformQuery } from "../config/db.js";

 const getProduct = async (req, res) => {
  try {
    let query = "select id , name from products";
    const params = [];
    const search = req.query.search;
    if (search) {
      query += " where name like ?";
      params.push(`%${search}%`);
    }
    const result = await PerformQuery(query, params);
    res.send(result);
  } catch (error) {
    res.status(500).send("data fetch error");
  }
};

export default getProduct

