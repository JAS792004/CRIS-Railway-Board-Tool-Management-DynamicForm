const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

router.get("/", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM zones ORDER BY zone_name"
        );

        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "Failed to fetch zones"
        });
    }
});

router.get("/", async (req,res)=>{

    const result =
        await pool.query(
            "SELECT * FROM zones ORDER BY zone_id"
        );

    res.json(result.rows);
});

// ADD ZONE

router.post("/", async (req,res)=>{

    const { zone_name } = req.body;

    const result =
        await pool.query(
            `
            INSERT INTO zones
            (zone_name)
            VALUES($1)
            RETURNING *
            `,
            [zone_name]
        );

    res.status(201).json(
        result.rows[0]
    );
});

module.exports = router;