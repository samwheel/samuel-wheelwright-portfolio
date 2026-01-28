import { Link } from "react-router";
import type { BlogItemType } from "../types/blog-item-type";
import { Truncate } from "@re-dev/react-truncate";
import striptags from "striptags"

export default function BlogItemComponent(props: { blogItem: BlogItemType }) {
    const {title, content, id} = props.blogItem;
    return (
        <div className="blog-item">
            <Link to={`/blog/${id}`}>
                <h2>{title}</h2>
            </Link>
            <div className="content">
                <Truncate lines={5} ellipsis={
                    <span>
                        . . . <Link to={`/blog/${id}`}>Read more</Link>
                    </span>
                }>{striptags(content)}</Truncate>
            
            </div>
        </div>
    )
}