
import React,{ useState, useEffect } from 'react'
import { Link,useParams } from "react-router-dom";
import QuizComponent from './QuizComponent';


export const Topic_detail = () => {
 
    const { slug } = useParams();
    const [topicData, setTopicData] = useState(null);
    const [showQuiz, setShowQuiz] = useState(false);
   
  
    useEffect(() => {
      const fetchTopicData = async () => {
        try {
          const response = await fetch(`http://127.0.0.1:8000/courses/${slug}`);
          if (!response.ok) {
            throw new Error('Failed to fetch topic data');
          }
  
          const data = await response.json();
          setTopicData(data);
        } catch (error) {
          console.error(error.message);
        }
      };
  
      fetchTopicData();
    }, [slug]);

    const handleAttendQuizClick = () => {
      setShowQuiz(true); // Show the quiz when the button is clicked
  };
    
  
  
    if (!topicData) {
      return <p>Loading...</p>;
    }
  
 
    return (


    <div>
    <header className="site-header justify-content-center align-items-center">
    <div className="container">
        <div className="row justify-content-center align-items-center">

            
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><Link href="index.html">Homepage</Link></li>

                        <li className="breadcrumb-item " aria-current="page">{topicData.course_name}</li>
                        </ol>
                        </nav>
       
                                
                        <div className="col-lg-12 col-md-6 col-sm-12 mb-5">
                        <div className="row">
                          <div className="col-lg-6 col-md-6 col-sm-12 mb-5">
                            <h2 className="custom-block custom-block-topics-listing bg-light-blue shadow-lg  text-white">{topicData.course_name}</h2>
                          </div>
                          <div className="col-lg-6 col-md-6 col-sm-6 mb-2">
                            <div className="custom-block custom-block-topics-listing bg-light-blue shadow-lg">
                              <p className="text-white">Course Type: {topicData.course_type}</p>
                              <p className="text-white">Course Price: {topicData.course_price}</p>
                              <p className="text-white">Course Offer Price: {topicData.course_offer_price}</p>
                              <p className="text-white">Course Status: {topicData.course_status}</p>
                            </div> 
                          </div>
                        </div>
                      
            
                <div className=" align-items-center mt-1">
                <a href="#topics-detail" className="btn custom-btn custom-border-btn smoothscroll me-4">
                  Read More
                </a>
                <a href="#attend-quiz" className="btn custom-btn custom-border-btn smoothscroll me-4" onClick={handleAttendQuizClick}>Attend Quiz</a>
                </div>
                </div>
            </div>
            </div>
            </header>
       

   <div className='bg-blue shadow-lg'>
            <section className="topics-detail-section section-padding" id="topics-detail">
              <div className="container">
                <div className="row">
                  <div className=" m-auto">
                    <h2 className="mb-5 text-white">{topicData.course_name}</h2>
                    <p className="fs-4 text-white">{topicData.course_description}</p>
      
                    <div className="row my-4">
                      <div className="col-lg-6 col-md-6 col-12">
                        <img src={topicData.thumbnail} className="topics-detail-block-image img-fluid" alt="" />
                      </div>
                      
                      </div>
                     
                   
                     
                  
              
                  </div>
                </div>
              </div>
            </section>
            </div>
            <section className="attend-quiz-section section-padding" id="attend-quiz">
         
            <div style={{ display: showQuiz ? 'block' : 'none' }}>
            <QuizComponent /></div>
            </section>
        
           
    
               
                              
    
    
                
    
  


               
 
    </div>
  )
}
