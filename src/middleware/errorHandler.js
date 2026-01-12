// centralised error handler
export const errorHandler = (req,res,err,next) =>{
    console.log(err.stack);
    return res.status(500).json({
        statusCode: 500,
        success: false,
        message: "Something went wrong",
        error: err.message
    })
}