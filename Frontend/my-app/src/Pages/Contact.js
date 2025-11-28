import React from 'react'
import { Link } from 'react-router-dom'

export const Contact = () => {
  return (
    <div>
    
    <section className="contact-section section-padding section-bg" >
                    <div className="container">
                        <div className="row">

                            <div className="col-lg-12 col-12 text-center">
                                <h2 className="mb-5">Get in touch</h2>
                            </div>





            <section class="section-padding section-bg">
                <div class="container">
                    <div class="row">

                        <div class="col-lg-12 col-12">
                            <h3 class="mb-4 pb-2">We'd love to hear from you</h3>
                        </div>

                        <div class="col-lg-6 col-12">
                            <form action="#" method="post" class="custom-form contact-form" role="form">
                                <div class="row">
                                    <div class="col-lg-6 col-md-6 col-12">
                                        <div class="form-floating">
                                            <input type="text" name="name" id="name" class="form-control" placeholder="Name" required=""/>
                                            
                                            <label htmlFor="floatingInput">Name</label>
                                        </div>
                                    </div>

                                    <div class="col-lg-6 col-md-6 col-12"> 
                                        <div class="form-floating">
                                            <input type="email" name="email" id="email" pattern="[^ @]*@[^ @]*" class="form-control" placeholder="Email address" required=""/>
                                            
                                            <label htmlFor="floatingInput">Email address</label>
                                        </div>
                                    </div>

                                    <div class="col-lg-12 col-12">
                                        <div class="form-floating">
                                            <input type="text" name="subject" id="name" class="form-control" placeholder="Name" required=""/>
                                            
                                            <label htmlFor="floatingInput">Subject</label>
                                        </div>

                                        <div class="form-floating">
                                            <textarea class="form-control" id="message" name="message" placeholder="Tell me about the project"></textarea>
                                            
                                            <label htmlFor="floatingTextarea">Tell me about the project</label>
                                        </div>
                                    </div>

                                    <div class="col-lg-4 col-12 ms-auto">
                                        <button type="submit" class="form-control">Submit</button>
                                    </div>

                                </div>
                            </form>
                        </div>
                        </div>
                        </div>
                        </section>

                            <div className="col-lg-5 col-12 mb-4 mb-lg-0">
                                <iframe className="google-map"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2595.065641062665!2d-122.4230416990949!3d37.80335401520422!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858127459fabad%3A0x808ba520e5e9edb7!2sFrancisco%20Park!5e1!3m2!1sen!2sth!4v1684340239744!5m2!1sen!2sth"
                                    style={{width:'100% ',height:250 ,border:0 ,allowFullScreen:"" ,loading:"lazy",
                                    referrerPolicy:"no-referrer-when-downgrade"}}></iframe>
                            </div>

                            <div className="col-lg-3 col-md-6 col-12 mb-3 mb-lg- mb-md-0 ms-auto">
                                <h4 className="mb-3">Head office</h4>

                                <p>Bay St &amp;, Larkin St, San Francisco, CA 94109, United States</p>

                                <hr />

                                <p className="d-flex align-items-center mb-1">
                                    <span className="me-2">Phone</span>

                                    <Link href="tel: 305-240-9671" className="site-footer-link">
                                        305-240-9671
                                    </Link>
                                </p>

                                <p className="d-flex align-items-center">
                                    <span className="me-2">Email</span>

                                    <Link href="mailto:info@company.com" className="site-footer-link">
                                        info@company.com
                                    </Link>
                                </p>
                            </div>

                            <div className="col-lg-3 col-md-6 col-12 mx-auto">
                                <h4 className="mb-3">Dubai office</h4>

                                <p>Burj Park, Downtown Dubai, United Arab Emirates</p>

                                <hr />

                                <p className="d-flex align-items-center mb-1">
                                    <span className="me-2">Phone</span>

                                    <Link href="tel: 110-220-3400" className="site-footer-link">
                                        110-220-3400
                                    </Link>
                                </p>

                                <p className="d-flex align-items-center">
                                    <span className="me-2">Email</span>

                                    <Link href="mailto:info@company.com" className="site-footer-link">
                                        info@company.com
                                    </Link>
                                </p>
                            </div>

                        </div>
                        </div>
                        </section>
                   






    
    
    
    
    
   
    
    
    </div>
  )
}
