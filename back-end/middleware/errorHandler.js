
const errorHandler = (err,req,res,next) => {
    console.log(err.message)

    const statusCode = err.message || 500;

    res.status(statusCode).json({
        "Message" : err.message || "Internal Server Erro",
        "Success" : false
    })
 

}

export default errorHandler
