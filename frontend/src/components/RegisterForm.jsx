import { useState } from 'react'
import { data,useNavigate } from 'react-router-dom';

function RegisterForm() {
    const [inp, setinp] = useState({
        name: "",
        email: "",
        password: ""
    });
    const [err, seterr] = useState({});
    const [mesg, setmsg] = useState();
    const navigate=useNavigate();
    function change(e) {
        let { name, value } = e.target;
        setinp({ ...inp, [name]: value.trim() })
    }
    function disMsg({ msg, type }) {
        setmsg({ msg, type })
        setTimeout(() => {
            setmsg(null)
        }, 3000)
    }
    function validation() {
        let err = {}
        if (!inp.name && !inp.email && !inp.password) {
            disMsg({ msg: "Please Fill The Values", type: "error" })
        }
        if (!inp.name) {
            err.name = "Please Enter A Name"
        }
        if (!inp.email) {
            err.email = "Please Enter A Email"
        }
        if (!inp.password) {
            err.password = "Please Enter A Password"
        }
          if (inp.password.length <6) {
            err.password = "Password Must Be Atleast 6 Characters Long  "
        }
        seterr(err);
        return Object.keys(err).length === 0
    }
    async function sendData(inputData) {
            let req = await fetch('http://localhost:7070/register', {
                method: "POST",
                headers: {
                     'Content-Type': 'application/json'
                },
                body: JSON.stringify(inputData)
            })
            let data= await req.json();
            if(!data.success)
            {
                let err=data.errors.length > 0 ? data.errors : data.message
                throw new Error( err || "Could Not Register The User");
            }
            return data
    }
    async function handle(e) {
        e.preventDefault();
        if (validation()) {
            try {
                let data = await sendData(inp);               
                         setinp({
                        name: "",
                        email: "",
                        password: ""
                    })
            disMsg({ msg: "SuccessFully Register The User", type: "success" })
             setTimeout(()=>{
                navigate('/login');  
             },1000)
            } catch (error) {
                return disMsg({ msg: error.message , type: "error" })
            }
        }
        else {
            disMsg({ msg: "Please Fix The Bug", type: "error" })
        }
    }
    return (
        <div className='flex w-full h-screen justify-center items-center bg-gray-700'>
            {
                mesg && (
                    <div className={`fixed top-3 px-6 py-3 rounded-lg shadow-lg text-white
          ${mesg.type === "success"
                            ? "bg-green-600 "
                            : "bg-red-600 "
                        }`}>
                        <p>
                            {mesg && mesg.msg}</p>
                    </div>
                )
            }
            <div className='w-1/1.7 sm:w-1/3 p-5 sm:p-10 bg-gray-600 text-sm text-white rounded-lg'>
                <form onSubmit={handle}>
                    <div className='mb-2'>
                        <label htmlFor="" className='text-lg'>Name</label>
                        <input type="text" name="name" id="" value={inp.name} onChange={change}
                            className={`text-lg border-2 px-2 ${err.name ? "border-red-600" : "border-gray-700"} focus:outline:none focus:outline-2 focus:outline-blue-500 py-2 rounded-md w-full`} />
                        <p >{err && err.name}</p>
                    </div>
                    <div className='mb-2'>
                        <label htmlFor="" className='text-lg'>Email</label>
                        <input type="email" name="email" id="" value={inp.email} onChange={change}
                            className={` text-lg border-2 px-2 ${err.email ? "border-red-600" : "border-gray-700"} focus:outline:none focus:outline-2 focus:outline-blue-500 py-2 rounded-md w-full`}
                        />
                        <p>{err && err.email}</p>
                    </div>
                    <div className='mb-6'>
                        <label htmlFor="" className='text-lg' >Password</label>
                        <input type="password" name="password" value={inp.password} onChange={change} id=""
                            className={`text-lg border-2 px-2 ${err.password ? "border-red-600" : "border-gray-700"} focus:outline:none focus:outline-2 focus:outline-blue-500 py-2 rounded-md w-full`}
                        />
                        <p>{err && err.password}</p>
                    </div>
                    <div>
                        <input className="w-full  mb-4 bg-blue-600 py-2 rounded-md text-lg" type="submit" value="Submit" />
                    </div>
                </form>
            </div>
        </div>
    )
}

export default RegisterForm