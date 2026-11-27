import './Contact.css'
import { useState } from 'react';
function Contact(){

    const [messageSent, setMessageSent] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        setMessageSent(true);
    }
    return(
        <div className='contact-page'>
            <div className='contact-heading'>
                <h1>Contact Us</h1>
                 <p>We would love to hear from you!</p>

            </div>

            <div className='contact-container'>
                <div className='contact-info'>
                     <h2>Get In Touch</h2>

                    <p>📧 Email: support@nexacart.com</p>
                    <p>📞 Phone: +94 77 123 4567</p>
                    <p>📍 Address: Colombo, Sri Lanka</p>

                    <h3>Wear Your Confidence ❤️</h3>
                    <p>Thank you for choosing NexaCart!</p>

                    <img src="https://images.pexels.com/photos/35696298/pexels-photo-35696298.jpeg" alt="" />
                </div>

                <div className='contact-form'>
                     <h2>Send Us a Message</h2>
                    <form action="">

                    <input type="text"
                    placeholder='Your Name' 
                    required/>

                    <input type="text"
                    placeholder='Your Email'
                    required />

                    <input type="text"
                    placeholder='Your Thougths'
                    required />

                    <textarea placeholder='Write Your Message!'
                    rows={6}
                    required>
                    </textarea>

                    <button type='sumbit' onClick={handleSubmit}>Send Message</button>

                    {messageSent && (
                            <p className="success-message">
                                ✅ Your message has been submitted successfully!
                            </p>
                        )}
                    </form>

                </div>

            </div>

        </div>

    )
}
export default Contact;