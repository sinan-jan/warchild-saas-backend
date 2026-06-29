const pool = require("../config/db");

const applyStudent = async (req, res) => {
    try {
        const { full_name, email, phone, age, program, message } = req.body;

        const student_id = "WC-" + Date.now();

        const query = `
            INSERT INTO applications 
            (student_id, full_name, email, phone, age, program, message)
            VALUES ($1,$2,$3,$4,$5,$6,$7)
            RETURNING *;
        `;

        const values = [
            student_id,
            full_name,
            email,
            phone,
            age,
            program,
            message
        ];

        const result = await pool.query(query, values);

        res.status(201).json({
            success: true,
            message: "Application submitted successfully",
            data: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

module.exports = {
    applyStudent
};
