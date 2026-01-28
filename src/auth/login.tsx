import { useState, type BaseSyntheticEvent, type KeyboardEvent } from "react"
import axios from "axios"
import { useNavigate } from "react-router"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export default function Login(props: {setAuthenticationStatus: (status: boolean) => void}) {
    const [credentials, setCredentials] = useState({email: "", password: ""})
    const [errorText, setErrorText] = useState("")
    const navigate = useNavigate()

    function handleSubmit(event: BaseSyntheticEvent) {
        axios.post(
            "https://api.devcamp.space/sessions", 
            {client: credentials},
            {withCredentials: true}
        ).then(response => {
            if(response.data.status === 'created') {
                props.setAuthenticationStatus(true)
                navigate("/")
            } else {
                setErrorText("Incorrect credentials.")
                props.setAuthenticationStatus(false)
            }
        }).catch(error => {
            setErrorText("An error occured")
            props.setAuthenticationStatus(false)
            console.log("login error", error)
        })
        event.preventDefault()
    }

    function handleChange(event: BaseSyntheticEvent) {
        setErrorText("")
        setCredentials({
            ...credentials,
            [event.target.name]: event.target.value
        })
    }

    function handleKeyPress(event: KeyboardEvent<HTMLFormElement>) {
        if (event.key === 'Enter') {
            handleSubmit(event as BaseSyntheticEvent)
        }
    }

    return (
        <div>
            <h1>LOGIN TO ACCESS YOUR DASHBOARD</h1>

            <div className="error-text">
                {errorText}
            </div>

            <form onSubmit={handleSubmit} onKeyDown={handleKeyPress} className="login-form">
                <div className="form-group">
                    <FontAwesomeIcon icon="envelope" />
                    <input 
                        type="email" 
                        name="email" 
                        placeholder="Your email" 
                        value={credentials.email} 
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <FontAwesomeIcon icon="lock" />
                    <input 
                        type="password"
                        name="password"
                        placeholder="Your password"
                        value={credentials.password}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit">Login</button>
            </form>
        </div>
    )
}