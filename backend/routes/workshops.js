const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

router.get("/:zoneId", async (req, res) => {
    try {
        const { zoneId } = req.params;

        const result = await pool.query(
            `SELECT *
             FROM workshops
             WHERE zone_id = $1
             ORDER BY workshop_name`,
            [zoneId]
        );

        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "Failed to fetch workshops"
        });
    }
});

router.post("/", async (req, res) => {

    try {

        const {
            workshop_name,
            location,
            zone_id
        } = req.body;

        const result = await pool.query(
            `
            INSERT INTO workshops
            (
                workshop_name,
                location,
                zone_id
            )
            VALUES ($1,$2,$3)
            RETURNING *
            `,
            [
                workshop_name,
                location,
                zone_id
            ]
        );

        res.status(201).json(
            result.rows[0]
        );

    } catch(err){

        console.error(err);

        res.status(500).json({
            error:"Failed to add workshop"
        });
    }
});

module.exports = router;