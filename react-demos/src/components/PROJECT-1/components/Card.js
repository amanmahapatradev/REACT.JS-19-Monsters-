import { AiFillStar } from 'react-icons/ai';
import { FaShoppingBag } from 'react-icons/fa';

function Card({ img, title, star, reviews, prevPrice, newPrice }) {
  return (
    <section className='card'>
      <img src={img || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80&fm=jpg'} alt={title || 'shoe'} className='card-img'/>
      <div className="card-details">
        <h3 className='card-title'>{title || 'Shoe'}</h3>
        <section className='card-reviews'>
          {star} {star} {star} {star}
          <span className='total-reviews'>{reviews || '4'}</span>
        </section>

        <section className='card-price'>
          <div className='price'>
            <del>{prevPrice}</del> {newPrice}
          </div>

          <div className='bag'>
            <FaShoppingBag className='bag-icon' />
          </div>
        </section>
      </div>
    </section>
  );
}

export default Card;

