import { z } from "zod";

const registerSchema  =z.object( {
    email:z.string().email(),
    password:z.string().min(6),
    bio:z.string().optional()
});

const loginSchema = z.object({
email:z.string().email(),
password:z.string().min(1)
});

const resetPasswordSchema = z.object({
    token:z.string().min(1),
    newpassword:z.string().min(6)
});

const forgetPasswordSchema = z.object({ 
    email:z.string().email()
});

export {registerSchema,loginSchema,resetPasswordSchema,forgetPasswordSchema};
