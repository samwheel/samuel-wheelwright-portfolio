import axios from "axios"
import { useCallback, useEffect, useRef, useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import BlogItemComponent from "../blog/blog-item"
import type { BlogItemType } from "../types/blog-item-type"
import BlogModal from "../modals/blog-modal"

export default function BlogPage(props: {loggedIn: boolean}) {
    const [blogItems, setBlogItems] = useState<BlogItemType[]>([])
    const [totalCount, setTotalCount] = useState<number>(0)
    const [pageNumber, setPageNumber] = useState<number>(1)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
    const fetchingRef = useRef<Set<number>>(new Set())

    const getBlogItems = useCallback((page: number) => {
        if (fetchingRef.current.has(page)) return

        fetchingRef.current.add(page)
        axios.get(
            `https://samuelwheelwright.devcamp.space/portfolio/portfolio_blogs?page=${page}`, 
            { withCredentials: true }
        ).then(response => {
            setBlogItems((items) => items.concat(response.data.portfolio_blogs))
            setTotalCount(response.data.meta.total_records)
            setIsLoading(false)
        }).catch(error => {
            console.error("Error fetching blog items:", error)
            setIsLoading(false)
        }).finally(() => {
            fetchingRef.current.delete(page)
        })
    }, [])

    useEffect(() => {
        getBlogItems(pageNumber)
    }, [pageNumber, getBlogItems])

    useEffect(() => {
        const handleScroll = () => {
            if (isLoading) return;
            if (blogItems.length >= totalCount) return;

            const documentElement = document.documentElement;
            if (window.innerHeight + documentElement.scrollTop + 1 >= documentElement.offsetHeight) {
                setIsLoading(true)
                setPageNumber(prev => prev + 1)
            }
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [isLoading, blogItems.length, totalCount])
    
    const handleDeleteClick = (blogItem: BlogItemType) => {
        axios.delete(
            `https://api.devcamp.space/portfolio/portfolio_blogs/${blogItem.id}`,
            {withCredentials: true}
        ).then(response => {
            setBlogItems(blogItems.filter(item => (
                blogItem.id !== item.id
            )))
            return response.data
        }).catch(error => {
            console.error("Delete blog item error:", error)
        })
    }

    const blogRecords = () => blogItems.map(item => (
        <div className="blog-item-wrapper" key={item.id}>
            <BlogItemComponent blogItem={item} />
            {props.loggedIn && <a onClick={() => handleDeleteClick(item)}>
                <FontAwesomeIcon icon="trash" />
            </a>}
        </div>
    ))

    const handleNewBlogSubmit = (blogItem: BlogItemType) => {
        setBlogItems([blogItem, ...blogItems])
        setIsModalOpen(false)
    }

    return (
        <div className="blog-container">
            <BlogModal 
                isOpen={isModalOpen} 
                closeFunction={() => setIsModalOpen(false)} 
                handleNewBlogSubmit={handleNewBlogSubmit} 
            />
            {props.loggedIn && <div className="new-blog-post-link">
                <a onClick={() => setIsModalOpen(true)}>
                    <FontAwesomeIcon icon="plus-circle" />
                </a>
            </div>}
            <div className="content-container">
                {blogRecords()}
            </div>
            {isLoading && (
                <div className="loading-icon">
                    <FontAwesomeIcon icon="spinner" spin />
                </div>
            )}
        </div>
    )
}