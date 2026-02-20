import { computeSQI } from "../engine/sqi.engine.js";
test("returns 0 for empty attempts", () => {
    const result = computeSQI("1", []);
    expect(result.overall_sqi).toBe(0);
});
//# sourceMappingURL=sqi.engine.test.js.map