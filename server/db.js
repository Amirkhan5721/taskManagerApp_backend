const mysql = require('mysql');

const connectDB = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "task_manager"
});


connectDB.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err.message);
    } else {
        console.log('Database Connected.');
    }
})

module.exports = connectDB;