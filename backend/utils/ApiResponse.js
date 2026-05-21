class ApiResponse{
    constructor(statusCode,message,data)
    {
       this.statusCode=statusCode,
       this.success=(statusCode<404),
       this.message=message,
       this.data=data
    }
}
export {ApiResponse}