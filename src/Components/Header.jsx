import {getCurrentDate} from "../helpers/dateHelper";

const Header = () => {
    return (
        <>
            <h1>CalorieTrack</h1>
            <p>Tvoj dnevni pregled ishrane</p>
            <p>{getCurrentDate()}</p>
        </>
    );
}

export default Header;