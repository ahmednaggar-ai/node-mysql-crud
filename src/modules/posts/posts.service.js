import { connection } from "../../database/connection.js"

const existUser = (userId)=>{
    return new Promise((resolve, reject)=>{
        connection.query("SELECT id FROM users WHERE id = ?", [userId], (err, rows)=>{
            if(err){
                return reject(err)
            }
            resolve(rows.length > 0)
        })
    })
}

export { existUser }