import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './contact.css';
import { Bounce } from 'react-toastify';

function Contact() {
    const [formData, setFormData] = useState({
        user_name: '',
        user_email: '',
        message: ''
    });
    const formRef = useRef();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.user_name) {
            toast.error('Name is required');
            return;
        }
        if (!formData.user_email) {
            toast.error('Email is required');
            return;
        } else if (!/\S+@\S+\.\S+/.test(formData.user_email)) {
            toast.error('Invalid email format');
            return;
        }
        if (!formData.message) {
            toast.error('Message is required');
            return;
        }

        emailjs.sendForm(
            'Nandu@20',  
            'Nandu@20',  
            formRef.current,
            'cJQutQHcKSwoqZ4pQ'  
        )
        .then(
            () => {
                toast.success('Message sent successfully!');
                alert('Message sent successfully!');
                setFormData({ user_name: '', user_email: '', message: '' });
                formRef.current.reset();
            },
            () => {
                toast.error('Failed to send message.');
            }
        );
    };

    return (
        <div className="contact-form">
            {/* <br /> */}
            <div className="cftitle">Contact <span>Me</span></div>
            <form ref={formRef} onSubmit={handleSubmit}>
                <div className="input-group">
                    <div className="input-field">
                        {/* <label>Your Name:</label> */}
                        <input
                            type="text"
                            name="user_name"
                            placeholder='Your Name:'
                            value={formData.user_name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-field">
                        {/* <label>Your Email:</label> */}
                        <input
                            type="email"
                            name="user_email"
                            placeholder='Your Email:'
                            value={formData.user_email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
                <div className="input-field">
                    {/* <label>Your Message:</label> */}
                    <textarea
                        name="message"
                        placeholder='Your Message:'
                        value={formData.message}
                        onChange={handleChange}
                        required
                    />
                </div>
                <br />
                <button type="submit">Submit</button>
            </form>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />
        </div>
    );
}

export default Contact;
