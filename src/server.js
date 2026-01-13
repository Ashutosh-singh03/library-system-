import express from "express";
import dotenv from "dotenv";
import errorHandler from "./middleware/err.js";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import userRoute from "./users/route/user.route.js";
import bookRoute from "./books/route/book.route.js";

dotenv.config();

await connectDB();
const app = express();

app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/public", express.static(path.join(__dirname, "../public")));
// set global prefix /api

app.use("/api", userRoute);
app.use("/books", bookRoute);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, console.log(`Server is listening on ${PORT}`));
