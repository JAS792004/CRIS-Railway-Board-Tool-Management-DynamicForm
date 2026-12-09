const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "railway_forms",
    password: "Ja$792004",
    port: 5432
});

module.exports = pool;