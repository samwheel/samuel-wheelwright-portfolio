import { useEffect, useState } from "react"
import { useParams } from "react-router"
import type { PortfolioItemType } from "../types/porotfolio-item-type"
import axios from "axios"

export default function PortfolioDetail() {
    const {portfolioItemSlug} = useParams() 
    const [portfolioItem, setPortfolioItem] = useState({} as PortfolioItemType)

    useEffect(() => {
        axios.get(
            `https://samuelwheelwright.devcamp.space/portfolio/portfolio_items/${portfolioItemSlug}`
        ).then(response => {
            setPortfolioItem(response.data.portfolio_item)
        }).catch(error => {
            console.error("Get portfolio item for portfolio-detail error:", error)
        })
    }, [portfolioItemSlug])

    const bannerStyles = {
        backgroundImage: "url(" + portfolioItem.banner_image_url + ")",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center center"
    }

    return (
        <div className="portfolio-detail-page">
            <div className="banner" style={bannerStyles}>
                <img src={portfolioItem.logo_url} alt="logo image" />
            </div>
            <div className="description-wrapper">
                <div className="description">
                    {portfolioItem.description}
                </div>
            </div>
            <footer>
                <a href={portfolioItem.url} className="site-link" target="_blank">
                    Visit {portfolioItem.name}
                </a>
            </footer>
        </div>
    )
}