import express from 'express';
import siteRouter from './routes/sites.js';
import dotenv from 'dotenv';
import path from "path";
import {fileURLToPath} from "url";

const dir = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(dir, "../../.env") });

const app = express();
const PORT = process.env.SERVER_PORT || 3000;

app.use("/api/sites", siteRouter);

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
})