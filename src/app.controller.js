import express from "express";
import { connection } from "./database/connection.js";
import usersRoute from "./modules/users/users.route.js";
import postsRoute from "./modules/posts/posts.route.js";



export const bootstrap = ()=>{
    const app = express();
    app.use(express.json());
    app.use("/api", usersRoute)
    app.use("/api", postsRoute)
    app.get("/", (req, res)=>{
        connection.query("SELECT 1+1 AS RESULT", (err, rows)=>{
            if(err){
                console.log("Error querying database", err)
            }else{
                console.log("Query executed successfully", rows)
                res.send(rows)
            }
        });
        
    });

    app.listen(3000, ()=>{
        console.log("Server is running on http://localhost:3000")
    });   
}