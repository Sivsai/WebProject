import dotenv from 'dotenv';
dotenv.config();
function requireEnv(key) {
    if(!process.env[key] ){
        throw new Error(`Missing requied env variables ${key}`);
    }
    return process.env[key];
}
export const env = {

    port : requireEnv("SERVER_PORT") || 4000,
    db:{
        host : requireEnv("DB_HOST"),
        user : requireEnv("DB_USER"),
        password : requireEnv("DB_PASSWORD"),
        database : requireEnv("DB_NAME"),
        db_port: requireEnv("DB_PORT")
    },
    jwt_secret : requireEnv("JWT_SECRET")
};

 