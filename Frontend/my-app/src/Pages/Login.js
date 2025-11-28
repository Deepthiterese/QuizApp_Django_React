import axios from 'axios';
import React,{useState} from 'react'
import { Link } from "react-router-dom";
import { Navigate,useNavigate } from 'react-router-dom';


export const Login = () => {
 
    /*const[username,setUsername] = useState('');
    const[password,setPassword]= useState('')
    const navigate = useNavigate()
  

    const handleLogin = async()=>{
        try{
            const response = await axios.get(('http://127.0.0.1:8000/api/token/'),{
                username:'',
                password:''
            
           }   );
            const isAdmin = response.data.isAdmin;

            if(!isAdmin){
                navigate('/topic-detail')
                console.log(response.data,'Login success')
                const{ refreshToken,accessToken} = response.data;
                localStorage.setItem('refresh_token',refreshToken)
                localStorage.setItem('access_token',accessToken)
                console.log(response.data)

            }
            else{
                alert('Check credential')
            }
        }catch(error){
            console.log('Error',error.message)
        }
    }*/

   /* const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
  
    const handleLogin = async () => {
        console.log(email)
      try {
        const response = await axios.post('http://localhost:8000/login/', {
          email: email,
          password: password,
        });
        console.log(data)
  
        const { access, refresh } = response.data;
  
        console.log('Access Token:', access);
        console.log('Refresh Token:', refresh);
        localStorage.setItem('refresh_token',refreshToken)
        localStorage.setItem('access_token',accessToken)
        console.log(response.data)

      } catch (error) {
        console.error('Login Error:', error.message);
      }
    };*/
   
    const [userData, setUserData] = useState({
       
        
        password: '',
        email: '',
       
        });
    const navigate = useNavigate()
    const handleChange = (e) => {
        const{name,value} = e.target;
        setUserData({
            ...userData,
            [name]: value
        });
    };
    
    const handleSubmit  = async (e)=>{
        e.preventDefault();
      
        
        try{
      const response =  await axios.post('http://127.0.0.1:8000/login/',userData)
      console.log('user logged in',response.data)
      const { access_token, refresh_token } = response.data;
     
       localStorage.setItem('access_token', access_token);
       localStorage.setItem('refresh_token', refresh_token);
       navigate('/')
       window.location.reload();
    
    }catch(error){
        console.log('Error',error.response)
    }
    }
  
 
 
 
    return (
    <div>
    
    <header className="site-header d-flex flex-column justify-content-center align-items-center">
    <div className="container">
        <div className="row align-items-center">

            
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><Link to={''}>Homepage</Link></li>

                        <li className="breadcrumb-item " aria-current="page">Login Form</li>
                    </ol>
                </nav>

                <h2 className="text-white">Login Form</h2>
            </div><br/><br/>

       


    <div className="container">
        <div className="row">

           
            <div className="col-lg-6 col-12">
           
                <form  method="post" role="form" className="custom-form contact-form"   onSubmit={handleSubmit} >
                    <div className="row">
                        <div className="col-lg-12 col-md-6 col-12">
                            <div className="form-floating">
                                <input type="email" name="email" id="email" pattern="[^ @]*@[^ @]*" className="form-control" placeholder="Email address" required="" autoComplete="email" value={userData.email} onChange={handleChange}/>
                                
                                <label htmlFor="email">Email</label>
                            </div>
                        </div>

                        <div className="col-lg-12 col-md-6 col-12"> 
                            <div className="form-floating">
                                <input type="password" name="password" id="password"  className="form-control" placeholder="password" required="" value={userData.password} onChange={handleChange}/><br/>
                                
                                <label htmlFor="password">password</label>
                            </div>
                        </div>

                        

                        <div className="col-lg-4 col-12 ">
                            <button type="submit" className="form-control">Submit</button>
                        </div>

                    </div><br/>
               
                   <div><Link to='/registration' className='text-white'>Create new Account&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</Link>   
               <Link href='#'  className='text-white'>Forgot Password?</Link></div>
               
               
               
               
                    </form>
            </div>

            </div>
   
          
            


        </div>
</div>
        
</header>
      














</div>
  )
}
