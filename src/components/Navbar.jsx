import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <h2>Mini Movies</h2>

            <div>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/movies">Movies</NavLink>
                <NavLink to="/about">About</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;