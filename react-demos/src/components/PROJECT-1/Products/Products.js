import { AiFillStar } from 'react-icons/ai';
import { FaShoppingBag } from "react-icons/fa";
import './Products.css'

function Products() {
    return (
        <section className='card-contioner'>
            <section className='card'>
                <img src='https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80&fm=jpg' alt='shoe'  className='card-img' />
                <div className="card-details">
                    <h3 className='card-title'>Shope</h3>
                    <section className='card-reviews'>
                        <AiFillStar className='ratings-star'/>
                        <AiFillStar className='ratings-star'/>
                        <AiFillStar className='ratings-star'/>
                        <AiFillStar className='ratings-star'/>
                        <span className='total-reviews'>4</span>
                    </section>

                    <section className='card-price'>
                        <div className='price'>
                            <del>$300</del>200
                        </div>

                        <div className='bag'>
                            <FaShoppingBag className='bag-icon'/>

                        </div>
                    </section>
                </div>
        </section>
        </section>

    )
}
export default Products;