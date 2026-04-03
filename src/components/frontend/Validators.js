/* ---------------- VALIDATION ---------------- */
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validate = (form) => {
    const newErrors = {};

    if (!form.email.trim()) {
        newErrors.email = "Email is required";
    } else if (!emailRegex.test(form.email)) {
        newErrors.email = "Invalid email format";
    }

    if (!form.password) {
        newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
};
