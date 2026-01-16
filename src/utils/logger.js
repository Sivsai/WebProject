

export const logger = (req,res,next) => {
  const start  = Date.now();
  res.on("finish", () =>{
    const duration = Date.now() - start;
    const userId = req.user?.userId || "Guest";
  console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms  user: ${userId}`);
  });

  next();
 
};

