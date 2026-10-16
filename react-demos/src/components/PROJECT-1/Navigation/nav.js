import {FiHeart} from 'react-icons/fi'
import {AiOutlineUser} from 'react-icons/ai'
import {FaShoppingCart} from 'react-icons/fa'

import './Nav.css';
function Nav() {
    return <nav>

        <div className='nav-container'>
            <input type='texdt' className='search-input' placeholder='Enter your search shoes.' />
        </div>

        <div className='profile-continer'>
            <a href='#'>
                <FiHeart className="nav-icons" />
            </a>
            <a href='nav-icons'>
                <FaShoppingCart />
            </a>
            <a href='#'>
                <AiOutlineUser />
            </a>
        </div>
    </nav>;
}
export default Nav;