import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router"
import type { BlogItemType } from "../types/blog-item-type"
import HTMLReactParser from "html-react-parser"
import BlogForm from "../blog/blog-form"

export default function BlogDetail(props: {loggedIn: boolean}) {
    const {blogItemId} = useParams()
    const [blogItem, setBlogItem] = useState<BlogItemType>({} as BlogItemType)
    const [editMode, setEditMode] = useState<boolean>(false)

    useEffect(() => {
        axios.get(
            `https://samuelwheelwright.devcamp.space/portfolio/portfolio_blogs/${blogItemId}` 
        ).then(response => {
            setBlogItem(response.data.portfolio_blog)
        }).catch(error => {
            console.error("Error fetching blog item:", error)
        })
    }, [blogItemId])

    function onFormSuccess(blog: BlogItemType) {
        setBlogItem(blog)
        setEditMode(false)
    }

    return (
        <div className="blog-container">
            {editMode ? (
                <BlogForm editMode={editMode} blog={blogItem} submitSuccess={onFormSuccess} />
            ) : (
                <div className="content-container">
                    <h1 onClick={() => {
                        if (props.loggedIn) {
                            setEditMode(true)
                        }
                    }}>{blogItem.title}</h1>
                    <div className="banner-image">
                        {blogItem.featured_image_url && <img src={blogItem.featured_image_url} alt="banner image" />}
                    </div>
                    <div className="blog-content">
                        {blogItem.content && HTMLReactParser(blogItem.content)}
                    </div>
                </div>
            )}
        </div>
    )
}