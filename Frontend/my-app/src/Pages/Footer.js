import React from 'react'
import { Link } from 'react-router-dom'

export const Footer = () => {
  return (
    <div>
    
   
<div className="site-footer section-padding">
<div className="container">
    <div className="row">

        <div className="col-lg-3 col-12 mb-4 pb-2">
            <Link className="navbar-brand mb-2" href="index.html">
                <i className="bi-back"></i>
                <span>Topic</span>
            </Link>
        </div>

        <div className="col-lg-3 col-md-4 col-6">
            <h6 className="site-footer-title mb-3">Resources</h6>

            <ul className="site-footer-links">
                <li className="site-footer-link-item">
                    <Link href="#" className="site-footer-link">Home</Link>
                </li>

                <li className="site-footer-link-item">
                    <Link href="#" className="site-footer-link">How it works</Link>
                </li>

                <li className="site-footer-link-item">
                    <Link href="#" className="site-footer-link">FAQs</Link>
                </li>

                <li className="site-footer-link-item">
                    <Link href="#" className="site-footer-link">Contact</Link>
                </li>
            </ul>
        </div>

        <div className="col-lg-3 col-md-4 col-6 mb-4 mb-lg-0">
            <h6 className="site-footer-title mb-3">Information</h6>

            <p className="text-white d-flex mb-1">
                <Link href="tel: 305-240-9671" className="site-footer-link">
                    305-240-9671
                </Link>
            </p>

            <p className="text-white d-flex">
                <Link href="mailto:info@company.com" className="site-footer-link">
                    info@company.com
                </Link>
            </p>
        </div>

        <div className="col-lg-3 col-md-4 col-12 mt-4 mt-lg-0 ms-auto">
            <div className="dropdown">
                <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown"
                    aria-expanded="false">
                    English</button>

                <ul className="dropdown-menu">
                    <li><button className="dropdown-item" type="button">Thai</button></li>

                    <li><button className="dropdown-item" type="button">Myanmar</button></li>

                    <li><button className="dropdown-item" type="button">Arabic</button></li>
                </ul>
            </div>

            <p className="copyright-text mt-lg-5 mt-4">Copyright © 2048 Topic Listing Center. All rights reserved.
                <br/><br/>Design: <Link rel="nofollow" href="https://templatemo.com" target="_blank">TemplateMo</Link>
                Distribution <Link href="https://themewagon.com">ThemeWagon</Link>
            </p>

        </div>
        
        </div>
        </div>
        </div>
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    </div>
  )
}
