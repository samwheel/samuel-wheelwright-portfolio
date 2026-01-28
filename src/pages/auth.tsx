import loginImage from "../assets/images/auth/login.jpg"
import Login from "../auth/login"

export default function AuthPage(props: {setAuthenticationStatus: (status: boolean) => void}) {
    return (
        <div className="auth-page">
            <div 
                className="side-image" 
                style={{
                    backgroundImage: `url(${loginImage})`
                }}
            />

            <div className="login-form-container">
                <Login setAuthenticationStatus={props.setAuthenticationStatus} />
            </div>
        </div>
    )
}