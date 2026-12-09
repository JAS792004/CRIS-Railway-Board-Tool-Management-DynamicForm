const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

// GET ALL RESPONSES
router.get("/", async (req, res) => {

    try {

        const result = await pool.query(
            `
            SELECT
                fr.response_id,
                fr.template_id,
                ft.title AS form_title,

                fr.workshop_id,
                w.workshop_name,

                z.zone_id,
                z.zone_code,
                z.zone_name,

                fr.submitted_by,
                u.full_name AS submitted_by_name,

                fr.response_data,
                fr.status,
                fr.submitted_at

            FROM form_responses fr

            JOIN form_templates ft
                ON fr.template_id = ft.template_id

            JOIN workshops w
                ON fr.workshop_id = w.workshop_id

            JOIN zones z
                ON w.zone_id = z.zone_id

            JOIN users u
                ON fr.submitted_by = u.user_id

            ORDER BY fr.submitted_at DESC
            `
        );

        res.json(result.rows);

    } catch (err) {

        console.error("FETCH RESPONSES ERROR:", err.message);

        res.status(500).json({
            error: "Failed to fetch responses"
        });
    }
});

module.exports = router;