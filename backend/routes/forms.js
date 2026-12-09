const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

// GET ALL FORMS
router.get("/", async (req, res) => {
    try {
        const result = await pool.query(
            `
            SELECT *
            FROM form_templates
            ORDER BY template_id DESC
            `
        );

        res.json(result.rows);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: "Failed to fetch forms"
        });
    }
});

// CREATE FORM
router.post("/", async (req, res) => {
    try {
        const {
            zone_id,
            title,
            description,
            fields,
            created_by
        } = req.body;

        if (!zone_id || !title || !fields || fields.length === 0 || !created_by) {
            return res.status(400).json({
                error: "Missing required form data"
            });
        }

        const result = await pool.query(
            `
            INSERT INTO form_templates
            (
                zone_id,
                title,
                description,
                fields,
                created_by
            )
            VALUES
            ($1, $2, $3, $4::jsonb, $5)
            RETURNING *
            `,
            [
                zone_id,
                title,
                description,
                JSON.stringify(fields),
                created_by
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (err) {
        console.error("CREATE FORM ERROR:", err.message);

        res.status(500).json({
            error: err.message
        });
    }
});

// GET FORM RESPONSES
router.get("/:id/responses", async (req, res) => {
    try {
        const result = await pool.query(
            `
            SELECT *
            FROM form_responses
            WHERE template_id = $1
            ORDER BY submitted_at DESC
            `,
            [req.params.id]
        );

        res.json(result.rows);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: "Failed to fetch responses"
        });
    }
});

// SUBMIT FORM RESPONSE
router.post("/:id/submit", async (req, res) => {
    try {
        const { id } = req.params;

        const {
            workshop_id,
            submitted_by,
            response_data
        } = req.body;

        const result = await pool.query(
            `
            INSERT INTO form_responses
            (
                template_id,
                workshop_id,
                submitted_by,
                response_data
            )
            VALUES
            ($1, $2, $3, $4::jsonb)
            RETURNING *
            `,
            [
                id,
                workshop_id,
                submitted_by,
                JSON.stringify(response_data)
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (err) {
        console.error("SUBMIT FORM ERROR:", err.message);

        res.status(500).json({
            error: err.message
        });
    }
});

// GET SINGLE FORM
router.get("/:id", async (req, res) => {
    try {
        const result = await pool.query(
            `
            SELECT *
            FROM form_templates
            WHERE template_id = $1
            `,
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: "Form not found"
            });
        }

        res.json(result.rows[0]);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            error: "Failed to fetch form"
        });
    }
});

module.exports = router;