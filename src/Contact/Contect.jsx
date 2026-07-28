import React from 'react'

export default function Contect() {
    return (
        <div>
            <div className="container mt-5">


                <div className="text-center mb-5">
                    <h1>Contact Us</h1>
                    <p className="lead">
                        We'd love to hear from you. Get in touch with us!
                    </p>
                </div>

                <div className="row">


                    <div className="col-md-6">
                        <h3>Send Us a Message</h3>

                        <form>
                            <div className="mb-3">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your name"
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Message</label>
                                <textarea
                                    className="form-control"
                                    rows="4"
                                    placeholder="Write your message"
                                ></textarea>
                            </div>

                            <button className="btn btn-primary">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
