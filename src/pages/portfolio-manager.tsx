import axios from "axios"
import {useEffect, useState} from "react"
import PortfolioSidebarList from "../portfolio/portfolio-sidebar-list"
import type { PortfolioItemType } from "../types/porotfolio-item-type"
import PortfolioForm from "../portfolio/portfolio-form"

export default function PortfolioManagerPage() {
    const [portfolioItems, setPortfolioItems] = useState<PortfolioItemType[]>([])
    const [portfolioToEdit, setPortfolioToEdit] = useState<PortfolioItemType>({} as PortfolioItemType)

    async function getPortfolioItems() {
        try {
            const response = await axios.get(
                "https://samuelwheelwright.devcamp.space/portfolio/portfolio_items?order_by=created_at&direction=desc",
                {withCredentials: true}
            )
            const result = await response.data.portfolio_items
            return result
        } catch(error) {
            console.error("get portfolio items error", error)
            return []
        }
    }

    function handleSuccessfulFormSubmit(portfolioItem: PortfolioItemType, editMode: boolean) {
        if (editMode) {
            getPortfolioItems().then(items => {
                setPortfolioItems(items)
            })
            setPortfolioToEdit({} as PortfolioItemType)
        } else {
            setPortfolioItems([portfolioItem].concat(portfolioItems))
        }
    }

    useEffect(() => {
        getPortfolioItems().then(items => {
            setPortfolioItems(items)
        })
    }, [])

    const handleDeleteClick = (item: PortfolioItemType) => {
        axios.delete(
            `https://samuelwheelwright.devcamp.space/portfolio/portfolio_items/${item.id}`,
            {withCredentials: true}
        ).then(response => {
            setPortfolioItems(portfolioItems.filter(i => i.id !== item.id))
            return response.data
        }).catch(error => {
            console.error("delete portfolio item error", error)
        })
    }

    function handleEditClick(item: PortfolioItemType) {
        setPortfolioToEdit(item)
    }

    return (
        <div className="portfolio-manager">
            <div className="portfolio-form">
                <PortfolioForm 
                    handleSuccessfulFormSubmit={handleSuccessfulFormSubmit}
                    portfolioToEdit={portfolioToEdit}
                />
            </div>
            <div className="portfolio-sidebar">
                <PortfolioSidebarList 
                    portfolioItems={portfolioItems} 
                    handleDeleteClick={handleDeleteClick}
                    handleEditClick={handleEditClick}
                />
            </div>
        </div>
    )
}