import "../styles/contact.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";

function Contact() {

return (

<section className="contact" id="contact">

<h2 className="contact-title">
Get In <span>Touch</span>
</h2>

<p className="contact-sub">
Have an idea, project, or just want to connect? I’m always open to exciting collaborations,
freelance work, or a quick chat about tech and creativity. Let’s build something great together
— feel free to reach out!
</p>

<div className="contact-container">

{/* LEFT SIDE */}

<div className="contact-info">

<h3>Contact Info</h3>

<div className="info-item">
<div className="icon"><FaEnvelope/></div>
<div>
<h4>Email</h4>
<p>rashithakoppurouthu@gmail.com</p>
</div>
</div>

<div className="info-item">
<div className="icon"><FaPhone/></div>
<div>
<h4>Phone</h4>
<p>+91 9347684446</p>
</div>
</div>

<div className="info-item">
<div className="icon"><FaMapMarkerAlt/></div>
<div>
<h4>Location</h4>
<p>Visakhapatnam, Andhra Pradesh, India</p>
</div>
</div>

<h4 className="connect">Connect With Me 🤝</h4>

<div className="social-icons">

<a href="#"><FaLinkedin/></a>
<a href="#"><FaInstagram/></a>
<a href="#"><FaGithub/></a>

</div>

</div>

{/* RIGHT SIDE FORM */}

<div className="contact-form">

<h3>Let's get in Touch</h3>

<p className="form-sub">Ready to cook something? 😊</p>

<form>

<label>Your Name</label>
<input type="text" placeholder="Enter Your Name"/>

<label>Your Email</label>
<input type="email" placeholder="rahul@gmail.com"/>

<label>Your Message</label>
<textarea placeholder="Type away! This box loves interesting stories ✍️"></textarea>

<button type="submit">Send Message</button>

</form>

</div>

</div>

</section>

);

}

export default Contact;