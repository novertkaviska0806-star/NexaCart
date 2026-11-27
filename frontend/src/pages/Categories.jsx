import './Categories.css'
function Categories(){

    const categories = [
        {
            name:"Men's Fashion",
            image:"https://images.pexels.com/photos/15912860/pexels-photo-15912860.jpeg"
        },
        {
            name:"Women's Fashion",
            image:"https://images.pexels.com/photos/8989592/pexels-photo-8989592.jpeg"
        },
        {
            name:"Shoes",
            image:"https://images.pexels.com/photos/2442892/pexels-photo-2442892.jpeg"
        },
        {
            name:"Accessories",
            image:"https://images.pexels.com/photos/15291674/pexels-photo-15291674.jpeg"
        }

    ]


    return(
        <div className="categories">

            <h1>Shop By Categories!</h1>
            <p>Explore Our Latest Collections</p>

            <div className="categories-container">
                {categories.map((category,index)=>(
                    <div className="categories-list" key={index}>
                        <img src={category.image} alt="" />
                        <p>{category.name}</p>
                     </div>
                    
                ))}

            </div>

        </div>

    )
}

export default Categories;