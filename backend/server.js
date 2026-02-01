import express from "express";
import dotenv from "dotenv"
import { connectDb } from "./config/db.js";
import path from "path"


import productRoutes from "./routes/product.route.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = path.resolve();

app.use(express.json()); //allows us to accept the json data to the body
app.use("/api/products", productRoutes);  //productRoutes go to ---routes(product.route.js) -----controller(product.controller.js)
if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "/frontend/dist")));
    app.get("*", (req, res) => {
        res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
    });
}
console.log(process.env.MONGO_URI)
app.listen(PORT, () => {
    connectDb();
    console.log("server started on the port :" + PORT);
})

