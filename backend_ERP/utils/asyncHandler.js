// export const asyncHandler = (fn) => (req, res, next) => {
//     Promise.resolve(fn(req, res, next)).catch((err) => {
//         console.log(err);
//         next();
//     });
// };

export const asyncHandler = (fn) => (req, res, next) => {
    // Pass 'err' into next() so the Error Middleware can catch it
    Promise.resolve(fn(req, res, next)).catch((err) => {
        console.error("Async Error:", err.message); // Log for debugging
        next(err); // 🚀 This is the critical fix
    });
};
