
import './App.css';
import Home from './Pages/Home';
import {Routes,Route} from "react-router-dom";
import {Login} from './Pages/Login'
import {Registration} from './Pages/Registration'
import {Topic_listing} from './Pages/Topic_listing'
import {Topic_detail} from './Pages/Topic_detail'
import { Header } from './Pages/Header';
import { Footer } from './Pages/Footer';
import { How_works } from './Pages/How_works';
import { Contact } from './Pages/Contact';
import { Faq } from './Pages/Faq';





function App() {
   
  return (
    <div className="App">
    
    <Header />
    
    <Routes>
    <Route path='' element={<Home/>}/>
    <Route path='/registration' element={<Registration/>}/>
    
    <Route path='/login' element={<Login/>}/>
    <Route path='/topic-listing' element={<Topic_listing/>}/>
    <Route path='/topic-detail/:slug' element={<Topic_detail />} />
    
    <Route path='/how-works' element={<How_works/>}/>
    <Route path='/contact' element={<Contact/>}/>
    <Route path='/faq' element={<Faq/>}/>
    
    
    
    </Routes>
    
      <Footer/>
      
    </div>
  );
}

export default App;
