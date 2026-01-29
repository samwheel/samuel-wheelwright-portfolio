import Modal from 'react-modal';
import BlogForm from '../blog/blog-form';
import type { BlogItemType } from '../types/blog-item-type';

Modal.setAppElement("#root");

export default function BlogModal(props: { 
        isOpen: boolean; 
        closeFunction: () => void; 
        handleNewBlogSubmit: (blogItem: BlogItemType) => void 
    }) {
    const customStyles = {
        content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            marginRight: '-50%',
            transform: 'translate(-50%, -50%)',
            width: '800px',
            height: '80%'
        },
        overlay: {
            backgroundColor: 'rgba(1, 1, 1, 0.75)'
        }
    }

    return (
        <Modal 
            isOpen={props.isOpen} 
            onRequestClose={props.closeFunction} 
            style={customStyles}
        >
            <BlogForm submitSuccess={props.handleNewBlogSubmit} editMode={false} />
        </Modal>
    )
}