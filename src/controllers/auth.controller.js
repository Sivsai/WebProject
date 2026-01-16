import {asyncHandler} from "../utils/asyncHandler.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../db/pool.js";
import crypto from "crypto"
import {env} from "../config/env.js";

const register = asyncHandler(async(req,res) =>{

  const key =req.headers["idempotency-key"];

  const existing = await pool.query(
    "SELECT * FROM idempotency_keys WHERE key = $1",
    [key]
  );
  if(existing.rows.length >0){
  return res.status(200).json(existing.rows[0].response);  
  }
  
const client =  await pool.connect();

  const {email,password,bio} = req.body;


  const passwordhash = await bcrypt.hash(password, 10);

  try{
    await client.query("BEGIN");

 await client.query(
    "INSERT INTO users (email,password) VALUES ($1,$2)",
    [email,passwordhash]
  );

  await client.query(
    "INSERT INTO profiles (user_id,bio) VALUES (currval('users_id_seq'),$1)",
    [bio||""]
  );


  const json = {message:"Registered Successfully"};

  await client.query(
    "INSERT INTO idempotency_keys(key,response) VALUES($1,$2)",
    [key,json]
  );
  await client.query("COMMIT");

  res.status(201).json(json);
}
catch(err){
  await client.query("ROLLBACK");

  if(err.code === "23505")
  return res.status(409).json({message:"user Already exists"});
else{
  throw err;
}
}
finally{
  client.release();
}

});

const login = asyncHandler(async(req,res) =>{

const {email,password} = req.body;



const result = await pool.query(
  "SELECT * FROM users WHERE email = $1",
  [email]
);

 if (result.rows.length === 0) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
const user = result.rows[0];
const isMatch = await bcrypt.compare(password,user.password);

if(!isMatch){
  return res.status(401).json({message:"Invalid Credentials"});
}
const token = jwt.sign(
  {userId : user.id,role:user.role},
 env.jwt_secret,
  {expiresIn:"1h"}
)
res.json({accessToken:token});
});

const profile = asyncHandler(async(req,res)=>{

  const result = await pool.query(
    "SELECT * FROM users WHERE id = $1",
    [req.user.userId]);

    if(result.rows.length == 0){
      return res.status(401).json({message:"User not found"});
    }
 res.json(result.rows[0]);
  
});
const forgetPassword = asyncHandler(async(req,res) =>{

const {email}  = req.body;
if(!email){
  return res.status(400).json({message:"Email is required"});
}
const result = await pool.query(
  "SELECT * FROM USERS WHERE email = $1",
  [email]
);
if(result.rows.length ===0){
  return res.status(200).json({ message: "If account exists, reset link sent" });
}
const token =  crypto.randomBytes(20).toString("hex");
const userId = result.rows[0].id;
const tokenHash = crypto
  .createHash("sha256")
  .update(token)
  .digest("hex");

try{
  await pool.query(
    "INSERT INTO password_resets(user_id,token_hash,expires_at) VALUES ($1,$2,NOW() + INTERVAL '15 minutes')",
    
    [userId,tokenHash]
  )
}catch(err){
  throw new err;
}

console.log("RESET TOKEN:", token);

res.json({ message: "If account exists, reset link sent" });

});
const resetPassword  = asyncHandler(async(req,res) =>{

  const {token,newPassword} = req.body;


  const tokenhash = crypto
  .createHash("sha256")
  .update(token)
  .digest("hex");

  const result = await pool.query(
    `
    SELECT user_id
    FROM password_resets
    WHERE token_hash = $1
      AND expires_at > NOW()
    `,
    //token is there and it is not exprired
   [tokenhash]
  );

  if(result.rows.length === 0 ){
    return res.status(400).json({message:"Invalid Token or expired token"});
  }

  const userId = result.rows[0].user_id;

  const newpasswordhash = await bcrypt.hash(newPassword,10);

  const client = await pool.connect();
  try{
    await client.query("BEGIN");

    await client.query(
      `
      UPDATE users
      SET password =  $1
      WHERE id = $2;
      `,
      [newpasswordhash,userId]
    )
    
    await client.query(
      `
      DELETE FROM password_resets WHERE user_id = $1;
      `,
      [userId]
    )
    await client.query("COMMIT")
  }
  catch(err){
    await client.query("ROLLBACK");
    throw err;
  }finally{
    client.release();
  }
  res.json({ message: "Password updated successfully" });

});

export {register,login,profile,forgetPassword,resetPassword};