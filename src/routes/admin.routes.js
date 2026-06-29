const express = require("express");
const router = express.Router();

const pool = require("../config/db");

// Get all applications
router.get("/applications", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM applications ORDER BY created_at DESC"
        );

        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update status (approve / reject)
router.put("/applications/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const result = await pool.query(
            "UPDATE applications SET status=$1 WHERE id=$2 RETURNING *",
            [status, id]
        );

        res.json({
            message: "Updated successfully",
            data: result.rows[0]
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete application
router.delete("/applications/:id", async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query(
            "DELETE FROM applications WHERE id=$1",
            [id]
        );

        res.json({ message: "Deleted successfully" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
