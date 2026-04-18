const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let items = [];

// API đăng bài
app.post("/post", (req, res) => {
    items.push(req.body);
    res.send({status:"ok"});
});

// API lấy dữ liệu
app.get("/items", (req, res) => {
    res.send(items);
});

app.listen(3000, () => console.log("Server chạy tại http://localhost:3000"));