import { 
    faTrash, 
    faSignOutAlt, 
    faArrowUpFromBracket, 
    faEdit, 
    faSpinner,
    faPlusCircle,
    faSignInAlt, 
    faEnvelope,
    faLock
} from '@fortawesome/free-solid-svg-icons'
import { library } from '@fortawesome/fontawesome-svg-core'
const icons = () => (
    library.add(
        faTrash, 
        faSignOutAlt, 
        faArrowUpFromBracket, 
        faEdit, 
        faSpinner, 
        faPlusCircle,
        faSignInAlt,
        faEnvelope,
        faLock
    )
)

export default icons