const asyncHandler = (requestHandler) => {
  try {
    return async (req, res, next) => {
      await requestHandler(req, res, next);
    };
  } catch (error) {
    next(error);
  }
};

export { asyncHandler };