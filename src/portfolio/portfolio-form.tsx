import { useState, useCallback, useRef, useEffect } from "react";
import axios from "axios";
import { useDropzone } from "react-dropzone";

import type { PortfolioItemType } from "../types/porotfolio-item-type";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { FormInputEvent } from "../types/form-input-event";

export default function PortfolioForm(props: {
        handleSuccessfulFormSubmit: (item: PortfolioItemType, isEditMode: boolean) => void,
        portfolioToEdit: PortfolioItemType
    }) {
    const [newPortfolioItem, setNewPortfolioItem] = useState<PortfolioItemType>({
        name: "",
        url: "",
        category: "Education",
        position: 0,
        description: ""
    } as PortfolioItemType);
    const [thumbImageFile, setThumbImageFile] = useState<File | null>(null);
    const [bannerImageFile, setBannerImageFile] = useState<File | null>(null);
    const [logoImageFile, setLogoImageFile] = useState<File | null>(null);
    const [isEditMode, setIsEditMode] = useState<boolean>(false);
    const apiUrl = "https://samuelwheelwright.devcamp.space/portfolio/portfolio_items";

    useEffect(() => {
        if (
            props.portfolioToEdit &&
            props.portfolioToEdit.id &&
            props.portfolioToEdit.id !== newPortfolioItem.id
        ) {
            setIsEditMode(true);
            setNewPortfolioItem(props.portfolioToEdit);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.portfolioToEdit.id]);

    const changeHandler = (event: FormInputEvent) => setNewPortfolioItem({
        ...newPortfolioItem,
        [event.target.name]: event.target.value
    })

    const dropTargetRef = useRef<'thumb' | 'banner' | 'logo' | null>(null);

    const onDropAll = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0]
        const target = dropTargetRef.current || 'thumb'

        if (target === 'thumb') {
            setThumbImageFile(file)
            setNewPortfolioItem(prev => ({ ...prev, thumb_image_url: URL.createObjectURL(file) }))
        } else if (target === 'banner') {
            setBannerImageFile(file)
            setNewPortfolioItem(prev => ({ ...prev, banner_image_url: URL.createObjectURL(file) }))
        } else if (target === 'logo') {
            setLogoImageFile(file)
            setNewPortfolioItem(prev => ({ ...prev, logo_url: URL.createObjectURL(file) }))
        }

        dropTargetRef.current = null
    }, [])

    const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
        onDrop: onDropAll,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
        },
        noClick: true,
        noKeyboard: true
    })

    function buildForm() {
        const formData = new FormData()

        formData.append('portfolio_item[name]', newPortfolioItem.name)
        formData.append('portfolio_item[url]', newPortfolioItem.url)
        formData.append('portfolio_item[position]', newPortfolioItem.position.toString())
        formData.append('portfolio_item[category]', newPortfolioItem.category)
        formData.append('portfolio_item[description]', newPortfolioItem.description)

        if (thumbImageFile) {
            formData.append('portfolio_item[thumb_image]', thumbImageFile)
        } else if (newPortfolioItem.thumb_image_url) {
            formData.append('portfolio_item[thumb_image_url]', newPortfolioItem.thumb_image_url)
        }

        if (bannerImageFile) {
            formData.append('portfolio_item[banner_image]', bannerImageFile)
        } else if (newPortfolioItem.banner_image_url) {
            formData.append('portfolio_item[banner_image_url]', newPortfolioItem.banner_image_url)
        }

        if (logoImageFile) {
            formData.append('portfolio_item[logo]', logoImageFile)
        } else if (newPortfolioItem.logo_url) {
            formData.append('portfolio_item[logo_url]', newPortfolioItem.logo_url)
        }

        return formData
    }

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
        axios({
            url: apiUrl + (isEditMode ? `/${newPortfolioItem.id}` : ''),
            method: isEditMode ? 'PUT' : 'POST',
            data: buildForm(),
            withCredentials: true
        }).then(response => {
            props.handleSuccessfulFormSubmit(response.data.portfolio_item, isEditMode)
        }).catch(error => {
            console.log("portfolio form error", error)
        })
        setBannerImageFile(null)
        setLogoImageFile(null)
        setThumbImageFile(null)
        setNewPortfolioItem({
            ...newPortfolioItem,
            name: '',
            url: '',
            position: 0,
            category: 'Education',
            description: '',
            thumb_image_url: '',
            banner_image_url: '',
            logo_url: ''
        })
        setIsEditMode(false)
        event.preventDefault()
    }

    return (
        <form onSubmit={handleSubmit} className="portfolio-form-wrapper">
            <div className="basic-data">
                <input 
                    type="text" 
                    name="name" 
                    autoComplete="off"
                    placeholder="Portfolio item name" 
                    value={newPortfolioItem.name} 
                    onChange={changeHandler}
                />
                <input 
                    type="text" 
                    name="url" 
                    placeholder="Portfolio item URL" 
                    value={newPortfolioItem.url} 
                    onChange={changeHandler}
                />
                <input 
                    type="text" 
                    name="position" 
                    placeholder="Portfolio item position" 
                    value={newPortfolioItem.position == 0 ? "" : newPortfolioItem.position} 
                    onChange={changeHandler}
                />
                <select name="category" value={newPortfolioItem.category} onChange={changeHandler} className="select-element">
                    <option value="Education">Education</option>
                    <option value="Test">Test</option>
                </select>
            </div>
            <div className="description">
                <textarea 
                    name="description"
                    placeholder="Portfolio item description"
                    value={newPortfolioItem.description}
                    onChange={changeHandler}
                ></textarea>
            </div>
            <div className="image-uploaders">
                <div
                    {...getRootProps()}
                    onClick={() => { dropTargetRef.current = 'thumb'; open(); }}
                    onDragEnter={() => { dropTargetRef.current = 'thumb'; }}
                    className="dropzone"
                >
                    <input {...getInputProps()} />
                    {isDragActive ? (
                        <FontAwesomeIcon icon="arrow-up-from-bracket" />
                    ) : (
                        newPortfolioItem.thumb_image_url ? (
                            <img src={newPortfolioItem.thumb_image_url} alt="Thumb preview" />
                        ) : (
                            <div>
                                <FontAwesomeIcon icon="arrow-up-from-bracket" />
                                <h2>Thumb Image</h2>
                            </div>
                        )
                    )}
                </div>

                <div
                    {...getRootProps()}
                    onClick={() => { dropTargetRef.current = 'banner'; open(); }}
                    onDragEnter={() => { dropTargetRef.current = 'banner'; }}
                    className="dropzone"
                >
                    <input {...getInputProps()} />
                    {isDragActive ? (
                        <FontAwesomeIcon icon="arrow-up-from-bracket" />
                    ) : (
                        newPortfolioItem.banner_image_url ? (
                            <img src={newPortfolioItem.banner_image_url} alt="Banner preview" />
                        ) : (
                            <div>
                                <FontAwesomeIcon icon="arrow-up-from-bracket" />
                                <h2>Banner Image</h2>
                            </div>
                        )
                    )}
                </div>

                <div
                    {...getRootProps()}
                    onClick={() => { dropTargetRef.current = 'logo'; open(); }}
                    onDragEnter={() => { dropTargetRef.current = 'logo'; }}
                    className="dropzone"
                >
                    <input {...getInputProps()} />
                    {isDragActive ? (
                        <FontAwesomeIcon icon="arrow-up-from-bracket" />
                    ) : (
                        newPortfolioItem.logo_url ? (
                            <img src={newPortfolioItem.logo_url} alt="Logo preview" />
                        ) : (
                            <div>
                                <FontAwesomeIcon icon="arrow-up-from-bracket" />
                                <h2>Logo Image</h2>
                            </div>
                        )
                    )}
                </div>
            </div>
            <div className="submit-button">
                <button type="submit">Save</button>
            </div>
        </form>
    )
}