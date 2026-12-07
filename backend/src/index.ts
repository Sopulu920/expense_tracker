import express from "express";
import "dotenv/config";
import test from "./routes/routetest.ts"
import { forwardToApp } from "./ngrok.ts";

const app = express();

const port = process.env.PORT;
app.use("/test", test)


app.listen(port, () => {
  forwardToApp()
  console.log(`hello finanical future at ${port}`);
});
