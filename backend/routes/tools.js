const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

// GET ALL TOOLS
router.get("/", async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                t.tool_id,
                t.tool_name,
                t.unit,
                tc.category_name
            FROM tool_catalog t
            JOIN tool_categories tc
                ON t.category_id = tc.category_id
            ORDER BY t.tool_name
        `);

        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "Failed to fetch tools"
        });
    }
});

// ADD TOOL
router.post("/", async (req, res) => {
    try {
        const {
            category_id,
            tool_name,
            unit,
            description
        } = req.body;

        const result = await pool.query(
            `
            INSERT INTO tool_catalog
            (category_id, tool_name, unit, description)
            VALUES ($1,$2,$3,$4)
            RETURNING *
            `,
            [
                category_id,
                tool_name,
                unit,
                description
            ]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "Failed to add tool"
        });
    }
});

router.get("/", async (req,res)=>{

    const result =
        await pool.query(
            "SELECT * FROM tool_catalog ORDER BY tool_id"
        );

    res.json(result.rows);
});

router.post("/", async (req,res)=>{

    const {
        tool_name,
        category
    } = req.body;

    const result =
        await pool.query(
            `
            INSERT INTO tool_catalog
            (
                tool_name,
                category
            )
            VALUES ($1,$2)
            RETURNING *
            `,
            [
                tool_name,
                category
            ]
        );

    res.status(201).json(
        result.rows[0]
    );
});

module.exports = router;