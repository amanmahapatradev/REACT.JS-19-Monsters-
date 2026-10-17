import {useState} from "react";

import Navigation from "./Navigation/Nav"
import Products from "./Products/Products";
import Recommanded from "./Recommended/Recommanded";
import Sidebar from "./Sidebar/Sidebar";

// Data Base
import products from './db/data'

function App() {
    const[selectedCategory,setSelectedCategory] = useState(null)

    //------------Input Files-----------------
    const [query,setQuery] = useState("")

    const handleInputChange = event => {
        setQuery(event.target.value)
    }

    const filtereditems = products.filter(product => product.title.toLocaleLowerCase().indexOf(query.toLocaleLowerCase() !== -1))

    //------------Radio Filter----------------
    const handleChange = event => {
        setSelectedCategory(event.target.value)
    }

    //------------------Buttons Filter---------
    const handleClick = event => {
        setSelectedCategory(event.target.value)
    }

    function filteredData(products,selected,query){
        let filteredProducts = products

        // Filtering input items
        if(query){
            filteredProducts = filtereditems
        }

        // Selected Filter
        
    }

    return <>
    <Sidebar />
    <Navigation />
    <Recommanded />
    <Products />
    
    </>
}
export default App;
