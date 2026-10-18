import { useState } from "react";

import Navigation from "./Navigation/Nav"
import Products from "./Products/Products";
import Recommanded from "./Recommended/Recommanded";
import Sidebar from "./Sidebar/Sidebar";
import Card from "./components/Card";
import './index.css'

// Data Base
import products from './db/data'

function App() {
    const [selectedCategory, setSelectedCategory] = useState(null)
    const [query, setQuery] = useState("")

    //------------Input Files-----------------
    const handleInputChange = event => {
        setQuery(event.target.value)
    }

    const filtereditems = products.filter(
        product => product.title.toLowerCase().indexOf(query.toLowerCase()) !== -1
    )

    //------------Radio Filter----------------
    const handleChange = event => {
        setSelectedCategory(event.target.value)
    }

    //------------Buttons Filter---------
    const handleClick = event => {
        setSelectedCategory(event.target.value)
    }

    function filteredData(products, selected, query) {
        let filteredProducts = products

        // Filtering input items
        if (query) {
            filteredProducts = filtereditems
        }

        // Selected Filter
        if (selected) {
            filteredProducts = filteredProducts.filter(({ category, color, company, newPrice, title }) => category === selected || color === selected || company === selected || newPrice === selected || title === selected
            );
        }

        return filteredProducts.map(({ img, title, star, reviews, newPrice, prevPrice }) => (
            <Card key={Math.random()} img={img} title={title} star={star} reviews={reviews} newPrice={newPrice} prevPrice={prevPrice} />
        ))
    }

    const result = filteredData(products, selectedCategory, query);


    return <>
        <Sidebar handleChange={handleChange} />
        <Navigation query={query} handleInputChange={handleInputChange} />
        <Recommanded handleClick={handleClick} />
        <Products result={result} />
    </>
}
export default App;
