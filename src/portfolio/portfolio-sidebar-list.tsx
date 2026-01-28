import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { PortfolioItemType } from "../types/porotfolio-item-type";

export default function PortfolioSidebarList(props: {
        portfolioItems: PortfolioItemType[], 
        handleDeleteClick: (item: PortfolioItemType) => void, 
        handleEditClick: (item: PortfolioItemType) => void
    }) {
    const portfolioList = props.portfolioItems.map(item => (
        <div key={item.id} className="portfolio-list-item">
            <div className="portfolio-list-thumb">
                <img src={item.thumb_image_url} alt="" />
            </div>
            <div className="text-content">
                <h1 className="title">{item.name}</h1>
                <div className="actions">
                    <a className="icon" onClick={() => props.handleEditClick(item)}>
                        <FontAwesomeIcon icon="edit" />
                    </a>
                    <a className="icon" onClick={() => props.handleDeleteClick(item)}>
                        <FontAwesomeIcon icon="trash" />
                    </a>
                </div>
            </div>
        </div>
    ))

    return (
        <div className="portfolio-sidebar-list">
            {portfolioList}
        </div>
    )
}