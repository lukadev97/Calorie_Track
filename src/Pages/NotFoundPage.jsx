import {Link} from "react-router-dom";

const NotFoundPage = () => {
    return (
        <div
            className="min-vh-100 d-flex align-items-center py-4 px-3"
            style={{backgroundColor: "#4e799e", color: "#f0f6fb"}}
        >
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-sm-10 col-md-7 col-lg-5">
                        <section className="card calorie-card border-0 rounded-4 shadow text-center">
                            <div className="card-body p-4">
                                <span className="text-uppercase opacity-75 fw-semibold small d-block mb-1">
                                    Greška 404
                                </span>
                                <h1 className="h4 card-title fw-bold mb-2">Page not found!</h1>
                                <p className="small opacity-75 mb-3">
                                    Tražena stranica ne postoji ili je premještena.
                                </p>
                                <Link
                                    to="/"
                                    className="btn btn-calorie-primary fw-semibold px-3 py-2 rounded-3"
                                >
                                    Nazad na početnu
                                </Link>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;