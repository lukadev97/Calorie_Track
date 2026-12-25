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
                                <h1 className="h4 card-title fw-bold mb-0">Page not found!</h1>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;