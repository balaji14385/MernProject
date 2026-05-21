import { body } from "express-validator";
const validateUser=()=>{
    return [
        body('email')
          .trim()
          .notEmpty()
          .withMessage("Please Enter Email")
          .isEmail()
          .withMessage("Invalid Email"),
          
        body('password')
          .trim()
          .notEmpty()
          .withMessage("please Enter Password")
          .isLength({min:6})
          .withMessage("please Enter At Least Minimum Six Characters")
    ]
}
export {validateUser}