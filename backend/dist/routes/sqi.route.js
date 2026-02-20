import { Router } from "express";
import { computeSQI } from "../engine/sqi.engine.js";
const router = Router();
router.post("/", (req, res) => {
    const { student_id, attempts, diagnostic_prompt } = req.body;
    if (!student_id || !Array.isArray(attempts)) {
        return res.status(400).json({ error: "Invalid payload" });
    }
    const result = computeSQI(student_id, attempts);
    res.json(result);
});
export default router;
//# sourceMappingURL=sqi.route.js.map