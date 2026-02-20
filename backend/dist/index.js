import express from "express";
import cors from "cors";
import sqiRouter from "./routes/sqi.route.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/compute-sqi", sqiRouter);
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
//# sourceMappingURL=index.js.map