import React , { useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import { Link } from "react-router-dom";



export const Registration = () => {
    const [userData, setUserData] = useState({
       
        username: '',
        password: '',
        email: '',
        first_name: '',
        last_name: '',
        phone_number: ''
        });
          const navigate = useNavigate();

    const handleChange = (e) => {
        const{name,value} = e.target;
        setUserData({
            ...userData,
            [name]: value
        });
    };
   const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("data", userData);

    try {
        const response = await axios.post(
            "http://127.0.0.1:8000/register/",
            userData
        );
        console.log("user registered", response.data);
        navigate('/login')
    } catch (error) {
        if (error.response) {
            console.log("Error Response:", error.response.data);
        } else if (error.request) {
            console.log("No response received:", error.request);
        } else {
            console.log("Error:", error.message);
        }
    }
};


   /*const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            const response = await axios.post('http://127.0.0.1:8000/register/', userData);
            console.log(response.data);
        }


        catch (error) {
            console.error(error);
        }
    };*/
    /*const handleSubmit = async (userData) => {
        try {
          const response = await fetch('http://127.0.0.1:8000/register/', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(response),
          });
      
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
      
          // Handle successful registration here
      
        } catch (error) {
          console.error('Registration failed:', error.message);
        }
      };*/
  
  
      
 /* const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const [email,setEmail] = useState('');
  const [first_name,setFirst_name] = useState('');
  const[last_name,setLast_name] = useState('');
  const[phone_number,setPhone_number] = useState('');
  
  const navigate = useNavigate();


   

  const handleSubmit = async (e)=>{
    e.preventDefault();
    console.log('Form Data:', email);

try{
        const userData ={
            username,
            password,
            email,
            first_name,
            last_name,
            phone_number
        }
        const response = await axios.post('http://127.0.0.1:8000/register/',userData)
    console.log('Registration successful',response.userData)
    navigate('/login')
    }catch(error){
        console.log('Error',error)
    }
  }  */
  
  
  
  
    return (
    <div>
    

   

        <header className="site-header d-flex flex-column justify-content-center align-items-center">
        <div className="container">
            <div className="row align-items-center">
    
                <div className="col-lg-5 col-12">
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item"><Link href="index.html">Homepage</Link></li>
    
                            <li className="breadcrumb-item active" aria-current="page">Registration Form</li>
                        </ol>
                    </nav>
    
                    <h2 className="text-white">Registration Form</h2>
                </div>
    
            </div>
        </div>
    </header>
    
    
    <section className="section-padding section-bg"/>
        <div className="container">
            <div className="row">
    
                <div className="col-lg-12 col-12">
                    <h3 className="mb-4 pb-2">We'd love to Register You</h3>
                </div>
    
                <div className="col-lg-12 col-12">
               
                    <form  method="post" className="custom-form contact-form" role="form"  onSubmit={handleSubmit} id='form' >
                        <div className="row">

                        <div className="col-lg-12 col-12">
                            
                                    <div className="col-lg-6 col-md-6 col-12">
                                        <div className="form-floating">
                                            <input type="text" name="username" id="username"  value={userData.username} onChange={handleChange}  className="form-control" placeholder="Username" required=""  autoComplete="username"/>
                                            
                                            <label htmlFor="username">Username</label>
                                        </div>
                                        </div>




                                        <div className="col-lg-12 col-12">
                            
                                    <div className="col-lg-6 col-md-6 col-12">
                                        <div className="form-floating">
                                            <input type="password" name="password" id="password" value={userData.password} onChange={handleChange} className="form-control" placeholder="Password" required="" />
                                            
                                            <label htmlFor="password" >Password</label>
                                        </div>
                                        </div>
                           

                                        <div className="col-lg-6 col-md-6 col-12"> 
                                        <div className="form-floating">
                                            <input type="email" name="email" id="email" pattern="[^ @]*@[^ @]*" value={userData.email} onChange={handleChange} className="form-control" placeholder="Email address" required="" autoComplete="email"/>
                                            
                                            <label htmlFor="email" >Email address</label>
                                        </div>
                                    </div>
                           
                                        <div className="col-lg-6 col-md-6 col-12">
                                <div className="form-floating">
                                    <input type="text" name="first_name" id="first_name" value={userData.first_name} onChange={handleChange} className="form-control" placeholder="Name" required="" autoComplete="name"/>
                                    
                                    <label htmlFor="first_name">Firstname</label>
                                </div>
                            </div>

                            <div className="col-lg-12 col-12">
                            
                                    <div className="col-lg-6 col-md-6 col-12">
                                        <div className="form-floating">
                                            <input type="text" name="last_name" id="last_name" value={userData.last_name} onChange={handleChange} className="form-control" placeholder="Name" required="" autoComplete="name"/>
                                            
                                            <label htmlFor="last_name" >Lastname</label>
                                        </div>
                                    </div>
    
                         

                            
                           
                            
                                    <div className="col-lg-12 col-12">
                            
                                    <div className="col-lg-6 col-md-6 col-12">
                                        <div className="form-floating">
                                            <input type="text" name="phone_number" id="number" value={userData.phone_number} onChange={handleChange}  className="form-control" placeholder="PhoneNumber" required=""/>
                                            
                                            <label  htmlFor="number">Phone Number</label>
                                        </div>
                                        </div>

                                        



                                        
                            
                            
                            
                            
                            
                    
    
                            <div className="col-lg-2 col-6 ">
                                <button type="submit" className="form-control">Submit</button>
                            </div>
                            </div>
                            </div>
                            </div>
                            </div>
                            </div>
                            
                    </form>
                        </div>
    
                        </div> 
                        </div> 
    
               
            
            
   
    
                
    
    
    
    
    
    
    
    
    
    
    
           
    
    </div>
      )
    }
  