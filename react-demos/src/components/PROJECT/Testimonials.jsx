import React, { useState } from 'react'
import './Testimonials.css'

const Testimonials = () => {
 const [currentIndex ,setCurrentIndex] = useState(0)
 const testimonials = [
    {
        quote: "This is the best product i have ever used!",
        author: "John Doe",
    },
    {
        quote: " I highly recomang this product to everyone !",
        author: ' John Smith',
    },
    {
        quote: "This product has completely changed my life",
        author: "Bob johanson",
    }
 ]
 const handlePrevClick = () => {
    setCurrentIndex(
        (currentIndex + testimonials.length - 1) % testimonials.length
    )
}
const handleNextClick = () => {
    setCurrentIndex(
        (currentIndex + 1) % testimonials.length
    )
}
 return (
    <div className="testimonials">
        <div className="testimonials-quote">
            {testimonials[currentIndex].quote}
        </div>

        <div className="testiomonials-author">
            {testimonials[currentIndex].author}
        </div>

        <div className='testiomonials-nav'>
            <button onClick={handlePrevClick}>Prev</button>
            <button onClick={handleNextClick}>Next</button>
        </div>
    </div>
 )
}

export default Testimonials