import{useState} from "react"
import axios from "axios"
import {toast,ToastContainer} from "react-toastify"

function Query() {

const URL="http://localhost:4000/addContact"

const [contactData,setContactData]=useState({userName:"",userEmail:"",userQuery:""})

const validateInput = (name, value) => {
    //const regEx=
    switch (name) {
      case 'userName':
      case 'city':
        if (/[^A-Za-z\s]/.test(value)) {
       alert(name.charAt(0).toUpperCase()+name.slice(1)+" Must contains only alphabets")

      //alert("Name must contain alphabets")
          return null;
        }
        return value;

   

      case 'userQuery':
        return value;

      default:
        return value;
    }
  };

//   const fetchData = (e) => {
//     const { name, value } = e.target;
//     const validatedValue = validateInput(name, value);
//     if (validatedValue !== null) {
//       setFormData({ ...formData, [name]: validatedValue });
//     }
//   };

const fetchData=(e)=>{
    const {name,value}=e.target;
    const validatedValue=validateInput(name,value);
if(validatedValue!=null){
setContactData({...contactData,[name]:validatedValue})//dynamic key

}
}
const submitData=async(e)=>{
e.preventDefault()
console.log(contactData);
try{
const serverResponse=await axios.post(URL,contactData)
console.log(serverResponse)

toast.success(serverResponse.data.message)
setContactData({userName:"",userEmail:"",userQuery:""})
}
catch(err){
console.log(err.message)
}

}

    return (
        <>
            <form onSubmit={submitData}>
                <div className="mb-2">
                    <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                    <input type="email" name ="userEmail" value={contactData.userEmail}  onChange={fetchData} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                </div>

                <div className="mb-1">
                    <label htmlFor="exampleInputPassword1" className="form-label">Name</label>
                    <input type="text" className="form-control" id="NameField" name="userName" onChange={fetchData} value={contactData.userName} />
                </div>

                <div className="mb-1">
                    <label htmlFor="exampleInputPassword1" className="form-label">Query</label>
                    <textarea className="form-control form-control-lg" value={contactData.userQuery}  onChange={fetchData} name ="userQuery" id="exampleFormControlTextarea1"></textarea>
                   
                </div>
                <div style={{ textAlign: "center", marginTop: "5px" }}>
                    <button type="submit" className="btn bg-primary">Submit</button>
                </div>
            </form>
            <ToastContainer/>
        </>
    )
}

export default Query