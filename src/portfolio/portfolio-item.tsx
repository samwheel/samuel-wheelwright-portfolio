import { useState } from "react";
import { Link } from "react-router";

export default function PortfolioItem(props: { item: { id: number; description: string; thumb_image_url: string; logo_url: string } }) {
    const {id, description, thumb_image_url, logo_url } = props.item
    const [itemClass, setItemClass] = useState("")

    return (
        <Link to={`/portfolio/${id}`}>
            <div 
                className="portfolio-item-wrapper"
                onMouseEnter={() => setItemClass("image-blur")}
                onMouseLeave={() => setItemClass("")}
            >
                <div 
                    className={"portfolio-img-background " + itemClass}
                    style={{
                        backgroundImage: `url(${thumb_image_url})`
                    }}
                />
                <div className="image-text-wrapper">
                    <div className="logo">
                        <img src={logo_url} alt="logo" />
                    </div>
                    <div className="subtitle">{description}</div>
                </div>
            </div>
        </Link>
    )
}