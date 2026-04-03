export const asyncHandler = async (fn) => {
  try {
    return await fn();
  } catch (error) {
    console.error("Handled Error:", error);
    throw error;
  }
};