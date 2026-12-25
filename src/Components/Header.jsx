const Header = () => {
    return (
        <header className="calorie-header rounded-4 p-3 p-sm-4 mb-3 mb-md-4 shadow-sm">
            <div className="d-flex flex-column flex-sm-row justify-content-sm-between align-items-sm-center gap-2">
                <div>
                    <span className="text-uppercase small fw-semibold d-block opacity-75">
                        Dnevni pregled
                    </span>
                    <h1 className="h4 h3-sm fw-bold mb-1">CalorieTrack</h1>
                    <p className="small mb-0 opacity-90">
                        Prati obroke, dnevni cilj i kalorije bez naprezanja očiju
                    </p>
                </div>
            </div>
        </header>
    );
};

export default Header;