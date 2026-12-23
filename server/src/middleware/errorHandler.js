const errorHandler = (err, req, res, next) => {
    console.error(err);

    if (res.headersSent) {
        return next(err);
    }

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message:
            statusCode === 500 && process.env.NODE_ENV === "production"
                ? "Internal server error"
                : err.message || "Something went wrong",
        data: null
    });
};

export default errorHandler;