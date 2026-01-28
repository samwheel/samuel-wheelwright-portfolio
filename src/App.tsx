import { BrowserRouter, Route, Routes } from 'react-router'
import { useEffect, useState } from 'react'
import axios from 'axios'


import NavigationContainer from './navigation/navigation-container'
import HomePage from './pages/home'
import AboutPage from './pages/about'
import ContactPage from './pages/contact'
import PortfolioDetail from './pages/portfolio-detail'
import NotFound from './pages/not-found'
import BlogPage from './pages/blog'
import AuthPage from './pages/auth'
import PortfolioManagerPage from './pages/portfolio-manager'
import BlogDetail from './pages/blog-detail'
import icons from './helpers/icons'

async function getLoginStatus() {
    const response = await axios.get(
        "https://api.devcamp.space/logged_in",
        { withCredentials: true }
    )
    const loggedIn = response.data.logged_in
    return loggedIn
}

function App() {
    const [loggedIn, setLoggedIn] = useState(false)
    icons()

    useEffect(() => {
        getLoginStatus().then(status => {
            setLoggedIn(status)
        })
    })

    function needsAuthPages() {
        return [<Route path='portfolio-manager' element={<PortfolioManagerPage />} />]
    }

    return (
        <div className='container'>
            <BrowserRouter>
                <NavigationContainer loggedIn={loggedIn} setLoggedIn={setLoggedIn} />

                <Routes>
                    <Route path='/' element={<HomePage />} />
                    <Route path='/about-me' element={<AboutPage />} />
                    <Route path='/contact' element={<ContactPage />} />
                    <Route path='/blog' element={<BlogPage loggedIn={loggedIn} />} />
                    <Route path='/blog/:blogItemId' element={<BlogDetail loggedIn={loggedIn} />} />
                    {loggedIn && needsAuthPages()}
                    <Route path='/auth' element={<AuthPage setAuthenticationStatus={setLoggedIn} />} />
                    <Route path='/portfolio/:portfolioItemSlug' element={<PortfolioDetail />} />
                    <Route path='*' element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App