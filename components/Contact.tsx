import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Get In Touch</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Have questions or want to book an appointment? Reach out to us!</p>
          <div className="mt-4 w-24 h-1 bg-cyan-600 mx-auto"></div>
        </div>

        <div className="bg-gray-50 p-8 md:p-12 rounded-2xl shadow-xl flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Send us a Message</h3>
            {submitted ? (
              <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded" role="alert">
                <p className="font-bold">Thank You!</p>
                <p>Your message has been sent successfully. We will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none"/>
                <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none"/>
                <input type="tel" name="phone" placeholder="Your Phone (Optional)" value={formData.phone} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none"/>
                <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required rows={5} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none"></textarea>
                <button type="submit" className="w-full bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-700 transition-colors duration-300 shadow-md">Send Message</button>
              </form>
            )}
          </div>
          <div className="lg:w-1/2">
             <h3 className="text-2xl font-bold mb-6 text-gray-800">Contact Information</h3>
             <div className="space-y-4 text-gray-700">
                <p className="flex items-start"><span className="font-semibold w-28">Address:</span>Home@56,12/1 Canal South Road, Kol-700015</p>
                <p className="flex items-start"><span className="font-semibold w-28">Phone:</span>+91 8910955926</p>
                <p className="flex items-start"><span className="font-semibold w-28">Email:</span>rehanphysicaltherapy@gmail.com</p>
             </div>
             <h3 className="text-2xl font-bold mt-8 mb-6 text-gray-800">Opening Hours</h3>
             <div className="space-y-2 text-gray-700">
                <p className="flex justify-between"><span>Monday - Saturday:</span><span>9:00 AM - 4:00 PM</span></p>
                <p className="flex justify-between"><span>Sunday:</span><span>Closed</span></p>
             </div>
             <a 
                href="https://maps.app.goo.gl/x3HcXVu2rtUpeb5j8?g_st=atm" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-8 block rounded-lg overflow-hidden shadow-lg h-64 bg-cover bg-center relative group"
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1594398933582-1672365a1d43?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}
              >
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
                  <div className="text-center text-white p-4">
                    <h4 className="text-xl font-bold">Map to our Clinic</h4>
                    <p className="mt-1 text-sm font-medium">Click for directions</p>
                  </div>
                </div>
              </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;