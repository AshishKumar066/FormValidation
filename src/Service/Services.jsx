import React from 'react'

export default function Services() {
    return (

        <div className="container mt-5">


            <div className="text-center mb-5">
                <h1>Our Services</h1>
                <p className="lead">
                    We provide high-quality software development services.
                </p>
            </div>


            <div className="row g-4 justify-content-center">

                <div className="col-md-4">
                    <div className="card h-100">
                        <div className="card-body text-center">
                            <h4 className="card-title">Web Development</h4>
                            <p className="card-text">
                                Build responsive and modern websites using HTML,
                                CSS, Bootstrap, JavaScript, and React.
                            </p>
                            <button className="btn btn-primary">
                                Read More
                            </button>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card h-100">
                        <div className="card-body text-center">
                            <h4 className="card-title">Java Development</h4>
                            <p className="card-text">
                                Develop secure and scalable applications using
                                Java, JDBC, Hibernate, and Spring Boot.
                            </p>
                            <button className="btn btn-success">
                                Read More
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}
