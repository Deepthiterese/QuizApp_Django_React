import React , { useState, useEffect }  from 'react';
import { Link } from "react-router-dom";
import { checkTokenAuthentication } from './authUtils';
import axios from 'axios';

export const Header = () => {
   
    const [isLoggedIn, setIsLoggedIn] = useState(checkTokenAuthentication());
    const [username, setUsername] = useState('');
    useEffect(() => {
        
        const isAuthenticated = checkTokenAuthentication();
        setIsLoggedIn(isAuthenticated);
        
    if (isAuthenticated) {
        fetchUsername();
    }
      
    }, [isLoggedIn]);
   
   
    const fetchUsername = async () => {
        try {
          const response = await axios.get('http://127.0.0.1:8000/api/token/validity/', {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('access_token')}`,
            },
          });
          console.log('Username response:', response.data); // Log the response data
          const username = response.data.message.split(' ')[1];
          console.log('Extracted username:', username); // Log the extracted username
          setUsername(username);
        } catch (error) {
          console.log('Error fetching username:', error);
        }
      };

    

    const handleLogout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        setIsLoggedIn(false); // Update isLoggedIn state when logging out
    };
                               
  
    return (
        
            <div>
            <div id="top">
        
           {isLoggedIn ?(
        
                <nav className="navbar navbar-expand-lg" style={{backgroundColor:'lightblue'}}>
                <div className="container">
               
                 <Link className="navbar-brand"> 
                        <i className="bi-back"></i>
                      <span>Quiz</span>
                    </Link>
            
                    <div className="d-lg-none ms-auto me-4">
                        <Link href="#top" className="navbar-icon bi-person smoothscroll"></Link>
                    </div>
            
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
            
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-lg-5 me-lg-auto">
                            <li className="nav-item">
                            <Link to=''>   <p className="nav-link click-scroll">Home</p></Link> 
                            </li>
                           
                                
                            <li className="nav-item">
                            <Link to='/topic-listing'>   <p className="nav-link click-scroll">Browse Courses</p></Link>
                            </li>
                            
            
                            <li className="nav-item">
                            <Link to='/how-works'>  <p className="nav-link click-scroll">How it works</p></Link>
                            </li>
            
                            <li className="nav-item">
                            <Link to='/faq'>  <p className="nav-link click-scroll">FAQs</p></Link>
                            </li>
            
                            <li className="nav-item">
                            <Link to='/contact'>  <p className="nav-link click-scroll">Contact</p></Link>
                            </li>
                     <li className="nav-item">
                            <Link to={''}>  <p className="nav-link click-scroll" onClick={handleLogout}>Logout</p></Link>
                            </li>
                            <li>
                            <div className="d-none d-lg-block mt-2 ms-1 ">
                            <Link to={'/contact'} className="navbar-icon bi-person smoothscroll"></Link>
                        </div> 
                        </li>
                        <li>
                            <div>
                             <p className='pt-3 ps-1'>Welcome {username}!</p>
                              
                            </div>
        
                            </li>
                       
                         
            
                            
        
                             
                        </ul>
                        
                       
                         
                    </div>
                </div>
            </nav>
            ):(
        
        
         <nav className="navbar navbar-expand-lg" style={{backgroundColor:'lightblue'}}>
                <div className="container">
               
                 <Link className="navbar-brand"> 
                        <i className="bi-back"></i>
                      <span>Quiz</span>
                    </Link>
            
                    <div className="d-lg-none ms-auto me-4">
                        <Link href="#top" className="navbar-icon bi-person smoothscroll"></Link>
                    </div>
            
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
            
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-lg-5 me-lg-auto">
                            <li className="nav-item">
                            <Link to=''>   <p className="nav-link click-scroll">Home</p></Link> 
                            </li>
                           
                                
                            
                            
            
                            <li className="nav-item">
                            <Link to='/how-works'>  <p className="nav-link click-scroll">How it works</p></Link>
                            </li>
            
                            <li className="nav-item">
                            <Link to='/faq'>  <p className="nav-link click-scroll">FAQs</p></Link>
                            </li>
            
                            <li className="nav-item">
                            <Link to='/contact'>  <p className="nav-link click-scroll">Contact</p></Link>
                            </li>
                     
            
                              <li className="nav-item dropdown">
                                <Link className="nav-link dropdown-toggle" href="#" id="navbarLightDropdownMenuLink" role="button"
                                    data-bs-toggle="dropdown" aria-expanded="false">Sign Up</Link>
            
                                <ul className="dropdown-menu dropdown-menu-light" aria-labelledby="navbarLightDropdownMenuLink">
                                    <li><Link to='/login'><p className="dropdown-item" >Login</p></Link></li>
                                     
                                    <li><Link to='/registration'><p className="dropdown-item" >Registration</p></Link></li>
                                </ul>
                            </li>
        
                             
                        </ul>
                        
                       
                         
                    </div>
                </div>
            </nav>)}
        
            
            </div>
            
            
            
            
            
            
            
            
            
            
            
            </div>
    )}