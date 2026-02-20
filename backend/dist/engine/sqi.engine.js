import { clamp } from "../utils/normalization.js";
import { initializeMaps } from "../utils/grouping.js";
const importanceMap = { A: 1, B: 0.7, C: 0.5 };
const difficultyMap = { E: 0.6, M: 1, H: 1.4 };
const typeMap = { Practical: 1.1, Theory: 1 };
export function computeSQI(student_id, attempts) {
    if (!attempts.length) {
        return emptyResponse(student_id);
    }
    const { topicMap, conceptMap } = initializeMaps(attempts);
    let totalWeighted = 0;
    let maxPossible = 0;
    attempts.forEach((a) => {
        const base = a.correct ? a.marks : -a.neg_marks;
        const weight = importanceMap[a.importance] *
            difficultyMap[a.difficulty] *
            typeMap[a.type];
        let weighted = base * weight;
        const ratio = a.time_spent_sec / a.expected_time_sec;
        if (ratio > 2)
            weighted *= 0.8;
        else if (ratio > 1.5)
            weighted *= 0.9;
        if (a.marked_review && !a.correct)
            weighted *= 0.9;
        if (a.revisits > 0 && a.correct)
            weighted += 0.2;
        totalWeighted += weighted;
        maxPossible += a.marks * weight;
        topicMap[a.topic].total += weighted;
        topicMap[a.topic].max += a.marks * weight;
        const key = `${a.topic}-${a.concept}`;
        conceptMap[key].total += weighted;
        conceptMap[key].max += a.marks * weight;
        conceptMap[key].attempts.push(a);
    });
    const overall_sqi = clamp((totalWeighted / maxPossible) * 100);
    const topic_scores = Object.entries(topicMap).map(([topic, v]) => ({
        topic,
        sqi: clamp((v.total / v.max) * 100)
    }));
    const concept_scores = Object.values(conceptMap).map((c) => ({
        topic: c.topic,
        concept: c.concept,
        sqi: clamp((c.total / c.max) * 100)
    }));
    const ranked_concepts_for_summary = buildRanking(conceptMap);
    return {
        student_id,
        overall_sqi: Number(overall_sqi.toFixed(2)),
        topic_scores,
        concept_scores,
        ranked_concepts_for_summary,
        metadata: {
            diagnostic_prompt_version: "1",
            computed_at: new Date().toISOString(),
            engine: "sqi-v0.1"
        }
    };
}
function buildRanking(conceptMap) {
    const ranked = Object.values(conceptMap).map((c) => {
        const concept_sqi = clamp((c.total / c.max) * 100);
        const wrong_flag = c.attempts.some((a) => !a.correct) ? 1 : 0;
        const importance_weight = importanceMap[c.attempts[0].importance];
        const avgRatio = c.attempts.reduce((sum, a) => sum + a.time_spent_sec / a.expected_time_sec, 0) / c.attempts.length;
        const time_factor = avgRatio < 1 ? 1 :
            avgRatio < 1.5 ? 0.7 : 0.4;
        const diagnostic_quality = 1 - concept_sqi / 100;
        const rawScore = 0.4 * wrong_flag +
            0.25 * importance_weight +
            0.2 * time_factor +
            0.15 * diagnostic_quality;
        const reasons = [];
        if (wrong_flag)
            reasons.push("Wrong earlier");
        if (importance_weight === 1)
            reasons.push("High importance (A)");
        if (concept_sqi < 60)
            reasons.push("Low diagnostic score");
        if (time_factor === 0.4)
            reasons.push("Time management issue");
        return {
            topic: c.topic,
            concept: c.concept,
            rawScore,
            reasons
        };
    }).sort((a, b) => b.rawScore - a.rawScore);
    const maxScore = ranked[0]?.rawScore || 1;
    return ranked.map((r) => ({
        topic: r.topic,
        concept: r.concept,
        weight: Number((r.rawScore / maxScore).toFixed(2)),
        reasons: r.reasons
    }));
}
function emptyResponse(student_id) {
    return {
        student_id,
        overall_sqi: 0,
        topic_scores: [],
        concept_scores: [],
        ranked_concepts_for_summary: [],
        metadata: {
            diagnostic_prompt_version: "1",
            computed_at: new Date().toISOString(),
            engine: "sqi-v0.1"
        }
    };
}
//# sourceMappingURL=sqi.engine.js.map