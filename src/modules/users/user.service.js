import { connection } from "../../database/connection.js"

const existUser = (email)=>{
    return new Promise((resolve, reject)=>{
        connection.query("SELECT id FROM users WHERE email = ?", [email], (err, rows)=>{
            if(err){
                return reject(err)
            }
            resolve(rows.length > 0)
        })
    })
}



export { existUser}