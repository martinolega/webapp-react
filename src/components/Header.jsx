import { NavLink } from "react-router-dom";

function Header() {
    const headerLinks = [
        { title: "Home", path: "/" },
        { title: "Movies", path: "/movies" }
    ];

    return (
        <header className="fixed-top">
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <NavLink to="/" className="navbar-nav">
                        Movie Searcher
                    </NavLink>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbar-nav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbar-nav">
                        <ul className="navbar-nav">
                            {headerLinks.map((link, index) => (
                                <li className="nav-item" key={index}>
                                    <NavLink
                                        className="nav-link"
                                        to={link.path}>
                                        {link.title}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header;