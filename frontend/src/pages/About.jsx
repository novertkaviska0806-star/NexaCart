import './About.css'

function About(){
    return(
        <section className='about-page'>

            <div className='about-hero'>
                 <h1>About NexaCart</h1>
                <p>Wear Your Confidence</p>
            </div>

            < div className='about-content'>

                <div className='about-image'>
                    
                    <img  src="https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Fashion Collection"/>
                </div>

                <div className='about-text'>
                     <h2>Welcome to NexaCart</h2>
                     <p>NexaCart is your destination for modern fashionand lifestyle products. We bring you stylish, comfortable and affordable fashion collections. </p>
                     <p>Our goal is to make online shopping simple,enjoyable and convenient for everyone.</p>
                </div>
        

                
                 
            </div>

        </section>
    )
}
export default About;