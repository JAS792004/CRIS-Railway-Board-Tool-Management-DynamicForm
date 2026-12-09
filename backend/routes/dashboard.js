const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

router.get("/summary", async (req, res) => {

    try {

        const zones =
            await pool.query(
                "SELECT COUNT(*) FROM zones"
            );

        const workshops =
            await pool.query(
                "SELECT COUNT(*) FROM workshops"
            );

        const tools =
            await pool.query(
                "SELECT COUNT(*) FROM tool_catalog"
            );

        const forms =
            await pool.query(
                "SELECT COUNT(*) FROM form_templates"
            );

        const responses =
            await pool.query(
                "SELECT COUNT(*) FROM form_responses"
            );

        res.json({
            totalZones:
                zones.rows[0].count,

            totalWorkshops:
                workshops.rows[0].count,

            totalTools:
                tools.rows[0].count,

            totalForms:
                forms.rows[0].count,

            totalResponses:
                responses.rows[0].count
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: "Dashboard failed"
        });
    }
});

module.exports = router;