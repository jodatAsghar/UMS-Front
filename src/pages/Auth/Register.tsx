// ContactForm.tsx
import React, { useState } from 'react';
import '../../styles/_register.scss';
import Swal from 'sweetalert2';

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  organization: string;
  services: string[];
};

const serviceOptions = [
  "Engineering Consultancy",
  "Construction",
  "Operation & Maintenance",
  "Procurement",
  "Project Management",
  "Technical Services"
];

const Register = () => {

    const [startTime] = useState(Date.now());
     const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    organization: '',
    services: []
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {

     if (honeypot) {
      
      return; 
    }
    const elapsed = (Date.now() - startTime) / 1000;
      if (elapsed < 5) { // Less than 5 seconds = likely bot
      alert('Form submitted too quickly!');
      return;
    }
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
  };

  return (
    <div className='register-page'>
    <div className="contact-form-container">
      <h2>Register with Us</h2>
     
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName">First Name*</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="lastName">Last Name*</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email*</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
           <input 
        type="text" 
        name="website" 
        style={{ display: 'none' }}
        onChange={(e) => setHoneypot(e.target.value)}
      />
        </div>

        <div className="form-group">
          <label htmlFor="organization">Organization Info</label>
          <input
            type="text"
            id="organization"
            name="organization"
            value={formData.organization}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Interested Services</label>
          <div className="services-checkbox-group">
            {serviceOptions.map(service => (
              <div key={service} className="checkbox-item">
                <input
                  type="checkbox"
                  id={`service-${service}`}
                  checked={formData.services.includes(service)}
                  onChange={() => handleServiceToggle(service)}
                />
                <label htmlFor={`service-${service}`}>{service}</label>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" className="submit-btn">Submit</button>
      </form>
      <div className='notebox'>
        <div className='note-heading'>Note:</div>
        <div className='note-description'>If you are not sure about this register form just send us an email on "Mr.Engineer@daralriyadh.com", Our technical team will review and give you a call.</div>
      </div>
    </div>
    </div>
  );
};

export default Register;