import { useState } from "react";
import type { FormInputEvent } from "../types/form-input-event";
import type { BlogItemType } from "../types/blog-item-type";
import axios from "axios";
import RichTextEditor from "../forms/rich-text-editor";
import Dropzone from "react-dropzone";

export default function BlogForm(props: { submitSuccess: (blogData: BlogItemType) => void; blog?: BlogItemType; editMode: boolean }) {
    const [blogData, setBlogData] = useState<BlogItemType>(
        props.blog || {
            id: 0,
            title: "",
            blog_status: "",
            content: "",
        } as BlogItemType
    );
    const [featuredImage, setFeaturedImage] = useState<File | null>(null)
    const apiUrl = "https://samuelwheelwright.devcamp.space/portfolio/portfolio_blogs"

    const buildForm = () => {
        const formData = new FormData()

        formData.append("portfolio_blog[title]", blogData.title)
        formData.append("portfolio_blog[blog_status]", blogData.blog_status)
        formData.append("portfolio_blog[content]", blogData.content)

        if (featuredImage) {
            formData.append("portfolio_blog[featured_image]", featuredImage)
        }

        return formData
    }

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        axios({
            method: props.editMode ? 'PUT' : 'POST',
            url: `${apiUrl}${props.editMode ? `/${blogData.id}` : ""}`,
            data: buildForm(),
            withCredentials: true
        }).then(response => {
            props.submitSuccess(response.data.portfolio_blog)

            setBlogData({
                id: 0,
                title: "",
                blog_status: "",
                content: ""
            } as BlogItemType)
        }).catch(error => {
            console.error("Blog form submit error:", error)
        })
        event.preventDefault()
    }

    const handleChange = (event: FormInputEvent) => {
        setBlogData({
            ...blogData,
            [event.target.name]: event.target.value
        })
    }

    return (
        <form onSubmit={handleSubmit} className="blog-form">
            <div className="text-inputs">
                <input 
                    type="text" 
                    name="title" 
                    placeholder="Blog Title"
                    value={blogData.title} 
                    onChange={handleChange} 
                />
                <input 
                    type="text" 
                    name="blog_status" 
                    placeholder="Blog Status"
                    value={blogData.blog_status} 
                    onChange={handleChange} 
                />
            </div>

            <div className="content-wrapper">
                <RichTextEditor setContentState={(content: string) => setBlogData({...blogData, content})} contentState={blogData.content} />
            </div>

            <div className="image-uploaders">
                <Dropzone onDrop={acceptedFiles => {
                    setFeaturedImage(acceptedFiles[0])
                    setBlogData({...blogData, featured_image_url: URL.createObjectURL(acceptedFiles[0])})
                }}>
                    {({getRootProps, getInputProps}) => (
                        <section>
                            <div {...getRootProps()} className="dropzone">
                                <input {...getInputProps()} />
                                {blogData.featured_image_url ? <img src={blogData.featured_image_url} alt="" /> : <p>Drag and drop files here, or click to select files</p>}
                            </div>
                        </section>
                    )}
                </Dropzone>
            </div>

            <button type="submit">Save</button>
        </form>
    )
}