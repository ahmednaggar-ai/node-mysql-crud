import { connection } from "../../database/connection.js"
import { existUser } from "./posts.service.js"

const getPosts = (req, res)=>{
    connection.query("SELECT p.id, p.title, p.content, u.name, u.email, u.age FROM posts p join users u on p.userId = u.id", (err, rows)=>{
        if(err){
            return res.status(500).send({
                message: "Error querying database",
                error: err
            })
        }
        return res.status(200).send({
            message: "Posts fetched successfully",
            data: rows
        })
    })
}

const getPostById = (req, res)=>{
    let {id} = req.params;
    connection.query("SELECT p.id, p.title, p.content, u.name, u.email, u.age FROM posts p join users u on p.userId = u.id WHERE p.id = ?", [id], (err, rows)=>{
        if(err){
            return res.status(500).send({
                message: "Error querying database",
                error: err
            })
        }
        if(rows.length === 0){
            return res.status(404).send({
                message: "Post not found"
            })
        }
        return res.status(200).send({
            message: "Post fetched successfully",
            data: rows[0]
        })
    })
}

const createPost = async(req, res)=>{
    let {title, content, userId} = req.body;
    try{
        let userExist = await existUser(userId);
        if(!userExist){
            return res.status(404).send({
                message: "User not found"
            })
        }
    }catch(err){
        return res.status(500).send({
            message: "Error querying database! while checking user existence",
            error: err
        })
    }
    connection.query("INSERT INTO posts (title, content, userId) VALUES (?, ?, ?)", [title, content, userId], (err, result)=>{
        if(err){
            return res.status(500).send({
                message: "Error querying database",
                error: err
            })
        }
        const createPostId = result.insertId;
        connection.query("SELECT * FROM posts WHERE id = ?", [createPostId], (err, rows)=>{
            if(err){
                return res.status(500).send({
                    message: "Error querying database",
                    error: err
                })
            }
            return res.status(201).send({
                message: "Post created successfully",
                data: rows[0]
            })
        })
        })
}

const updatePost = (req, res)=>{
    let {id} = req.params;
    let {title, content} = req.body;
    connection.query("UPDATE posts SET title = ?, content = ? WHERE id = ?", [title, content, id], (err, result)=>{
        if(err){
            return res.status(500).send({
                message: "Error querying database",
                error: err
            })
        }
        if(result.affectedRows === 0){
            return res.status(404).send({
                message: "Post not found"
            })
        }
        connection.query("SELECT p.id, p.title, p.content, u.name, u.email, u.age FROM posts p join users u on p.userId = u.id WHERE p.id = ?", [id], (err, rows)=>{
            if(err){
                return res.status(500).send({
                    message: "Error querying database",
                    error: err
                })
            }
        })
        return res.status(200).send({
            message: "Post updated successfully",
            data: rows[0]
        })
    })
}

const deletePost = (req, res)=>{
    let {id} = req.params;
    connection.query("DELETE FROM posts WHERE id = ?", [id], (err, rows)=>{
        if(err){
            return res.status(500).send({
                message: "Error querying database",
                error: err
            })
        }
        if(rows.affectedRows === 0){
            return res.status(404).send({
                message: "Post not found"
            })
        }
        return res.status(200).send({
            message: "Post deleted successfully",
            data: Number(id)
        })
    })
}

export {getPosts, getPostById, createPost, updatePost, deletePost}