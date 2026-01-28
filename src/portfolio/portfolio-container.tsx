import { useState, useEffect } from "react"
import axios from 'axios'

import PortfolioItem from "./portfolio-item"
import type { PortfolioItemType } from "../types/porotfolio-item-type";

export default function PortfolioContainer() {
    const [allPortfolioData, setAllPortfolioData] = useState<PortfolioItemType[]>([])
    const [portfolioData, setPortfolioData] = useState<PortfolioItemType[]>(allPortfolioData);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        axios
            .get("https://samuelwheelwright.devcamp.space/portfolio/portfolio_items")
            .then(response => {
                const responseData = response.data.portfolio_items
                setAllPortfolioData(responseData);
                setPortfolioData(responseData);
                setLoading(false);
            })
            .catch(error => {console.error(error)})
    }, [])

    function filterData(filter: string) {
        setPortfolioData(allPortfolioData.filter(item => item.category === filter));
    }

    if(loading) {
        return (
            <div>
                loading
            </div>
        )
    }
    else {
        return (
            <div className="portfolio-container">
                <div className="filter-buttons">
                    <button onClick={() => setPortfolioData(allPortfolioData)}>All</button>
                    <button onClick={() => filterData('Education')}>Education</button>
                    <button onClick={() => filterData('Experience')}>Experience</button>
                </div>
                <div className="portfolio-items-wrapper">

                    {portfolioData.map((item) => {
                        return <PortfolioItem key={item.id} item={item} />
                    })}
                </div>
            </div>
        );
    }
}