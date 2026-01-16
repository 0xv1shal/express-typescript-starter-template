import express from 'express';

const app = express();

// It automatically converts the raw JSON payload in the request body into a usable JavaScript object.
app.use(express.json());

export default app;
