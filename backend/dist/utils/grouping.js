export function initializeMaps(attempts) {
    const topicMap = {};
    const conceptMap = {};
    attempts.forEach((a) => {
        if (!topicMap[a.topic]) {
            topicMap[a.topic] = { total: 0, max: 0 };
        }
        const key = `${a.topic}-${a.concept}`;
        if (!conceptMap[key]) {
            conceptMap[key] = {
                topic: a.topic,
                concept: a.concept,
                total: 0,
                max: 0,
                attempts: []
            };
        }
    });
    return { topicMap, conceptMap };
}
//# sourceMappingURL=grouping.js.map