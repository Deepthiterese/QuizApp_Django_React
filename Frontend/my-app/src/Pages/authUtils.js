






export const checkTokenAuthentication = () => {
    
    const accessToken = localStorage.getItem('access_token');
  

    if (accessToken) {
    
      return true;
    }
  
    return false; 
  };