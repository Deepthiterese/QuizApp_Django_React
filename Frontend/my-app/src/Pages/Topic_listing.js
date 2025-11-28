import React, { useState, useEffect } from 'react'
import { Link } from "react-router-dom";
import AOS from 'aos';
import 'aos/dist/aos.css';

export const Topic_listing = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000, // Animation duration in milliseconds
            once: true, // Only animate once
        });
    }, []);



    const [topics, setTopics] = useState([]);

   
    const fetchTopics = async () => {
        
      try {
        const response = await fetch('http://127.0.0.1:8000/courses/'); 
  
        if (!response.ok) {
          throw new Error('Failed to fetch topics');
        }
  
        const data = await response.json();
        setTopics(data);
  
        
        console.log('Fetched Topics:', data);
      } catch (error) {
        console.error(error.message);
      }
    };
  
   
    useEffect(() => {
      fetchTopics();
    }, []);
  
    console.log('Topics:', topics);

    return (
        <div>
            <header className="site-header d-flex flex-column justify-content-center align-items-center">
                <div className="container">
                    <div className="row align-items-center">

                        <div className="col-lg-5 col-12">
                            <nav aria-label="breadcrumb">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item"><Link href="index.html">Homepage</Link></li>

                                    <li className="breadcrumb-item active" aria-current="page">Topics Listing</li>
                                </ol>
                            </nav>

                            <h1 className="text-white">Topics Listing</h1>
                        </div>

                    </div>
               


            <section className="section-padding">
                <div className="container">
                    <div className="row">

                        <div className="col-lg-12 col-12 text-center">
                            <h2 className="mb-4 text-blue">Popular Topics</h2>
                        </div>

                        <div>
                        
      {topics.map((topic) => (
        <div
                                key={topic.id}
                                className="custom-block custom-block-topics-listing bg-white shadow-lg mb-5 "
                                data-aos="fade-up" // Example AOS animation type
                                data-aos-duration="1000" // Example animation duration in milliseconds
                                data-aos-delay="200" // Example animation delay in milliseconds
                               
                            >
   
  


        <div key={topic.id} className="custom-block custom-block-topics-listing bg-light-blue shadow-lg mb-5"  >
          <div className="d-flex" >
            <img src={topic.thumbnail} className="custom-block-image img-fluid" alt={topic.course_name} />
            <div className="custom-block-topics-listing-info d-flex">
              <div>
                <h5 className="mb-2">{topic.course_name}</h5>
                <p className="mb-0 text-black">{topic.course_description}</p>
                <Link to={`/topic-detail/${topic.slug}`}>
                  <p className="btn custom-btn mt-3 mt-lg-4 bg-blue">Learn More</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
        </div>
      ))}
    </div>
 
    
                          
                          

                        <div className="col-lg-12 col-12">
                            <nav aria-label="Page navigation example">
                                <ul className="pagination justify-content-center mb-0">
                                    <li className="page-item">
                                        <Link className="page-link" href="#" aria-label="Previous">
                                            <span aria-hidden="true">Prev</span>
                                        </Link>
                                    </li>

                                    <li className="page-item active" aria-current="page">
                                        <Link className="page-link" href="#">1</Link>
                                    </li>

                                    <li className="page-item">
                                        <Link className="page-link" href="#">2</Link>
                                    </li>

                                    <li className="page-item">
                                        <Link className="page-link" href="#">3</Link>
                                    </li>

                                    <li className="page-item">
                                        <Link className="page-link" href="#">4</Link>
                                    </li>

                                    <li className="page-item">
                                        <Link className="page-link" href="#">5</Link>
                                    </li>

                                    <li className="page-item">
                                        <Link className="page-link" href="#" aria-label="Next">
                                            <span aria-hidden="true">Next</span>
                                        </Link>
                                    </li>
                                </ul>
                            </nav>
                        </div>

                    </div>
                </div>
            </section>
            </div>
            </header>

            <section className="section-padding section-bg">
                <div className="container">
                    <div className="row">

                        <div className="col-lg-12 col-12">
                            <h3 className="mb-4 ">Trending Topics</h3>
                        </div>

                        <div className="col-lg-6 col-md-6 col-12 mt-3 mb-4 mb-lg-0">
                            <div className="custom-block bg-white shadow-lg">
                                <Link href="topics-detail.html">
                                    <div className="d-flex">
                                        <div>
                                            <h5 className="mb-2">Investment</h5>

                                            <p className="mb-0">Lorem Ipsum dolor sit amet consectetur</p>
                                        </div>

                                        <span className="badge bg-finance rounded-pill ms-auto">30</span>
                                    </div>

                                    <img src={require("../images/topics/undraw_Finance_re_gnv2.png")} className="custom-block-image img-fluid" alt="" />
                                </Link>
                            </div>
                        </div>

                        <div className="col-lg-6 col-md-6 col-12 mt-lg-3">
                            <div className="custom-block custom-block-overlay">
                                <div className="d-flex flex-column h-100">
                                    <img src={require("../images/businesswoman-using-tablet-analysis.jpg")} className="custom-block-image img-fluid" alt="" />

                                    <div className="custom-block-overlay-text d-flex">
                                        <div>
                                            <h5 className="text-white mb-2">Finance</h5>

                                            <p className="text-white">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sint animi necessitatibus aperiam repudiandae nam omnis</p>

                                            <Link href="topics-detail.html" className="btn custom-btn mt-2 mt-lg-3">Learn More</Link>
                                        </div>

                                        <span className="badge bg-finance rounded-pill ms-auto">25</span>
                                    </div>

                                    <div className="social-share d-flex">
                                        <p className="text-white me-4">Share:</p>

                                        <ul className="social-icon">
                                            <li className="social-icon-item">
                                                <Link href="#" className="social-icon-link bi-twitter"></Link>
                                            </li>

                                            <li className="social-icon-item">
                                                <Link href="#" className="social-icon-link bi-facebook"></Link>
                                            </li>

                                            <li className="social-icon-item">
                                                <Link href="#" className="social-icon-link bi-pinterest"></Link>
                                            </li>
                                        </ul>

                                        <Link href="#" className="custom-icon bi-bookmark ms-auto"></Link>
                                    </div>

                                    <div className="section-overlay"></div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>




        </div>
    )
}

