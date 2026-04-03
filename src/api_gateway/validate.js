export const validateRequired = (data, requiredFields = []) => {
    const missing = requiredFields.filter((field) => !data[field]);

    if (missing.length) {
        throw new Error(`Missing fields: ${missing.join(", ")}`);
    }
};
