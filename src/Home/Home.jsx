import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
    return (
        // <div>
        //     {/* Home Page */}
        //     <h3>This is the Home Page</h3>
        //     <Link className='mx-2' to={"/About"}>About Us</Link>
        //     <Link className='mx-2' to={"/Service"}>Services</Link>
        //     <Link className='mx-2' to={"/Contact"}>Contect</Link>

        // </div>

        <div>
            <div className="container mt-5">

                <div className="text-center">
                    <h1>Welcome to My Website</h1>
                    <p className="lead">
                        This is the Home Page of our React Router Application.
                    </p>
                </div>

                <div className="row mt-5">

                    <div className="col-md-4">
                        <div className="card text-center">
                            <div className="card-body">
                                <h4>About Us</h4>
                                <p>Know more about our company and our mission.</p>
                                <Link className="btn btn-primary" to="/About">
                                    Visit
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card text-center">
                            <div className="card-body">
                                <h4>Services</h4>
                                <p>Explore the services that we provide.</p>
                                <Link className="btn btn-success" to="/Service">
                                    Visit
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card text-center">
                            <div className="card-body">
                                <h4>Contact</h4>
                                <p>Get in touch with us for any queries.</p>
                                <Link className="btn btn-warning" to="/Contact">
                                    Visit
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}


