
const jsonServer = require("json-server");
const path = require("path");
const fs = require("fs");

const server = jsonServer.create();

const LOCAL_DB_PATH = path.join(__dirname, "db.json");

const DB_PATH = process.env.DB_PATH || LOCAL_DB_PATH;

// Check whether the database exists
if (!fs.existsSync(DB_PATH)) {
    if (process.env.DB_PATH) {
        // Initialize persistent database using local db.json
        fs.copyFileSync(LOCAL_DB_PATH, DB_PATH);
    } else {
        console.error("Database file not found:", DB_PATH);
        process.exit(1);
    }
}

const router = jsonServer.router(DB_PATH);
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);
server.use(router);

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend running on port ${PORT}`);
    console.log(`Database loaded from: ${DB_PATH}`);
});
