import { Router, type Request, type Response } from "express";
import { estimate } from "../lib/estimator.js";
import { APP_NAME, ESTIMATOR_NAME } from "../lib/constants.js";
import type { ProjectInput } from "../lib/types.js";

const router: Router = Router();

router.post("/estimate", (req: Request, res: Response) => {
  try {
    const input: ProjectInput = req.body;

    if (!input.projectName || !input.estimatedHours || !input.materials) {
      res.status(400).json({
        error: "Missing required fields: projectName, estimatedHours, materials",
      });
      return;
    }

    const result = estimate(input);

    res.json({
      app: APP_NAME,
      engine: ESTIMATOR_NAME,
      ...result,
    });
  } catch (err) {
    res.status(500).json({ error: "Estimation failed" });
  }
});

router.get("/health", (_req: Request, res: Response) => {
  res.json({
    app: APP_NAME,
    engine: ESTIMATOR_NAME,
    status: "ok",
  });
});

export default router;
