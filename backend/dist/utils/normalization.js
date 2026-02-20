export const clamp = (value) => {
    if (!isFinite(value))
        return 0;
    return Math.min(Math.max(value, 0), 100);
};
//# sourceMappingURL=normalization.js.map