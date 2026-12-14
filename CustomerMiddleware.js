const express = require("express");
const app = express();

// Middleware
function customerMiddleware(req, res, next) {
    console.log("Customer Middleware Executed");
    next();
}

// Apply middleware
app.use(customerMiddleware);

// GET API
app.get("/api/student", (req, res) => {
    res.json({
        success: true,
        message: "Customer details retrieved successfully"
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});