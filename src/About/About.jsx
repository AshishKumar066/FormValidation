import React from 'react'

export default function About() {
    return (


        <div className="container mt-5">


            <div className="text-center mb-5">
                <h1>About Us</h1>
                <p className="lead">
                    Learn more about our company and what we do.
                </p>
            </div>

            <div className="row">

                <div className="col-md-6">
                    <h2>Who We Are</h2>
                    <p>
                        We are a team of passionate developers dedicated to
                        building modern, responsive, and user-friendly web
                        applications. Our goal is to provide quality software
                        solutions that help businesses grow.
                    </p>
                </div>
                <div className='col-md-6'>
                    <h2>Our Mission</h2>
                    <p>
                        Our mission is to deliver innovative, reliable, and
                        scalable applications using the latest technologies like
                        React, Bootstrap, Java, and Spring Boot.
                    </p>
                </div>

                <div>
                    <button className="btn btn-primary">
                        Learn More
                    </button>
                </div>

            </div>
        </div>
    )
}
