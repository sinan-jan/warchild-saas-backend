const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "warchild",
    password: "sinan1234",
    port: 5432,
});

module.exports = pool;
