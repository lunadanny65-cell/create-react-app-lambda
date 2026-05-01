import express from "express";
import estimateRouter from "./routes/estimate.js";
import { APP_NAME, ESTIMATOR_NAME } from "./lib/constants.js";

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(express.json());
app.use("/api", estimateRouter);

app.get("/", (_req, res) => {
  res.json({
    app: APP_NAME,
    engine: ESTIMATOR_NAME,
    version: "1.0.0",
    endpoints: {
      health: "GET  /api/health",
      estimate: "POST /api/estimate",
    },
  });
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} (${ESTIMATOR_NAME}) running on port ${PORT}`);
});
