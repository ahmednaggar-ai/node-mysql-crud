import mysql from "mysql2";


const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "mysql2"
})

connection.connect((err)=>{
    if(err){
        console.log("Error connecting to database", err)
    }else{
        console.log("Connected to database")
    }
})

export { connection }