import { body } from "express-validator";
export const registerValidation=()=>{
    return[
        body('name')
         .trim()
         .notEmpty()
         .withMessage("Please Enter A Name")
         .isAlpha()
         .withMessage("Enter Only Letters In Name Field")
         .isLength({min:4 , max:20})
         .withMessage("The Name Field Must Contain Min is 4 Characters and Max is 20 Characters"),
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