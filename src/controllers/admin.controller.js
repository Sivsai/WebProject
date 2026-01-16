import pool from "../db/pool.js";
import {asyncHandler} from "../utils/asyncHandler.js";



const getAllUsers = asyncHandler(async(req,res) =>{


  const result = await pool.query(
  "SELECT id,email,role FROM users"
);

if(result.rows.length ===0){
  return res.status(404).json({message:"No users found"});
}
res.json(result.rows);

});

export {getAllUsers};