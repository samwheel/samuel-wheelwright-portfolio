import { Link, NavLink, useNavigate } from "react-router"
import axios from "axios"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export default function NavigationComponent(props: {loggedIn: boolean, setLoggedIn: (status: boolean) => void}) {
    const navigate = useNavigate()

    const dynamicLink = (route: string, linkText: string) => <div className="link-wrapper">
        <NavLink to={route}>{linkText}</NavLink>
    </div>

    const handleLogout = async () => {
        try {
            const response = await axios.delete("https://api.devcamp.space/logout", {withCredentials: true})
            if (response.status === 200) {
                props.setLoggedIn(false)
                navigate("/")
            }
            return response.data
        } catch (error) {
            console.error("Logout failed:", error)
        }
    }

    return (
        <nav>
            <div className="common-links">
                {dynamicLink("/", "Home")}
                {dynamicLink("/about-me", "About Me")}
                {dynamicLink("/contact", "Contact")}
                {dynamicLink("/blog", "Blog")}
                {props.loggedIn && dynamicLink("/portfolio-manager", "Portfolio Manager")}
            </div>

            <div className="user-links">
                SAMUEL WHEELWRIGHT
                {props.loggedIn ? <a onClick={handleLogout}>
                    <FontAwesomeIcon icon="sign-out-alt" />
                </a> : <Link to="/auth"><FontAwesomeIcon icon="sign-in-alt" /></Link>}
            </div>
        </nav>
    )
}