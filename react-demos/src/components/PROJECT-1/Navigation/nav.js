import {FiHeart} from 'react-icons/fi'
import {AiOutlineUser} from 'react-icons/ai'
import {FaShoppingCart} from 'react-icons/fa'

import './Nav.css';
function Nav({ handleInputChange, query }) {
    return <nav>

        <div className='nav-container'>
            <input 
                type='text' 
                className='search-input' 
                placeholder='Enter your search shoes.' 
                style={{color:"black"}} 
                onChange={handleInputChange}
                value={query}
            />
        </div>

        <div className='profile-continer'>
            <a href='#'>
                <FiHeart className="nav-icons" />
            </a>
            <a href='nav-icons'>
                <FaShoppingCart className='nav-icons' />
            </a>
            <a href='#'>
                <AiOutlineUser className='nav-icons' />
            </a>
        </div>
    </nav>;
}
export default Nav;