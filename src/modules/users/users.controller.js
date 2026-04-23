import { connection } from "../../database/connection.js"
import { existUser } from "./user.service.js"

const getUsers = (req, res) => {
    connection.query("SELECT id, name, email, age FROM users", (err, rows) => {
      if (err) {
        return res.status(500).send({
          message: "Error querying database",
          error: err
        });
      }
  
      res.status(200).send({
        message: "Users fetched successfully",
        data: rows
      });
    });
  };


const getUserById = (req, res)=>{
    let { id} = req.params;
    connection.query("SELECT id, name, email, age FROM users WHERE id = ?", [id], (err, rows)=>{
        if(err){
            res.status(500).send({
                message: "Error querying database",
                error: err
            })
        }else{
            if(rows.length === 0){
                return res.status(404).send({
                    message: "User not found"
                })
            }
            res.status(200).send({
                message: "User fetched successfully",
                data: rows[0]
            })
        }
    })
}

const createUser = async (req, res)=>{
    let { name, email, age } = req.body;
    try{
        let userExist = await existUser(email);
        if(userExist){
            return res.status(400).send({
                message: "User already exists"
            })
        }
        connection.query("INSERT INTO users (name, email, age) VALUES (?, ?, ?)", [name, email, age], (err, rows)=>{
            if(err){
                return res.status(500).send({
                    message: "Error querying database",
                    error: err
                })
            }
            const createdUserId = rows.insertId;
            connection.query("SELECT id, name, email, age FROM users WHERE id = ?", [createdUserId], (fetchErr, userRows)=>{
                if(fetchErr){
                    return res.status(500).send({
                        message: "Error querying database",
                        error: fetchErr
                    })
                }
                return res.status(201).send({
                    message: "User created successfully",
                    data: userRows[0]
                })
            })
        })
    }catch(err){
        return res.status(500).send({
            message: "Error querying database",
            error: err
            })
    }
}

const updateUser = (req, res)=>{
    let {id} = req.params;
    let { name, email, age } = req.body;
    connection.query("UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?", [name, email, age, id], (err, result)=>{
        if(err){
            return res.status(500).send({
                message: "Error querying database",
                error: err
            })
        }
        if(result.affectedRows === 0){
            return res.status(404).send({
                message: "User not found"
            })
        }
        connection.query("SELECT id, name, email, age FROM users WHERE id = ?", [id], (err, rows)=>{
            if(err){
                return res.status(500).send({
                    message: "Error querying database",
                    error: err
                })
            }
            return res.status(200).send({
                message: "User updated successfully",
                data: rows[0]
            })
        })
    })
}

const deleteUser = (req, res)=>{
    let { id} = req.params;
    connection.query("DELETE FROM users WHERE id = ?", [id], (err, rows)=>{
        if(err){
            return res.status(500).send({
                message: "Error querying database",
                error: err
            })
        }
        if(rows.affectedRows === 0){
            return res.status(404).send({
                message: "User not found"
            })
        }
        return res.status(200).send({
            message: "User deleted successfully",
            data: Number(id)
        })
    })
}
export { getUsers, getUserById, createUser, updateUser, deleteUser }