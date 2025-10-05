import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! We received your message.`);
    console.log('Form data submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  const styles = {
    pageSection: {
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px',
    },
    formWrapper: {
      width: '500px',
      marginLeft: 'auto',
      marginRight: 'auto',
    },
    formContainer: {
      width: '100%',
      height: '560px',
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      padding: '30px',
      borderRadius: '8px',
      color: '#000000',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    heading: {
      color: '#FFD700',
      textAlign: 'center',
      marginBottom: '10px',
      marginTop: 0,
    },
    introText: {
      textAlign: 'center',
      marginBottom: '15px',
      color: '#ffffff',
      fontWeight: '500',
      fontSize: '1rem',
    },
    label: {
      fontWeight: '600',
      color: '#FFD700',
      marginBottom: '8px',
    },
    input: {
      width: '100%',
      padding: '10px',
      marginBottom: '16px',
      borderRadius: '4px',
      border: '1px solid #FFD700',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      color: '#000000',
      fontSize: '1rem',
      outline: 'none',
    },
    textarea: {
      width: '100%',
      padding: '10px',
      marginBottom: '16px',
      borderRadius: '4px',
      border: '1px solid #FFD700',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      color: '#000000',
      fontSize: '1rem',
      resize: 'vertical',
      outline: 'none',
      flexGrow: 1,
    },
    button: {
      backgroundColor: '#FFD700',
      color: '#000000',
      padding: '12px 24px',
      border: 'none',
      borderRadius: '6px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease',
      alignSelf: 'center',
      width: '50%',
    },
    buttonHover: {
      backgroundColor: '#e6c200',
    }
  };

  const [hover, setHover] = React.useState(false);

  return (
    <div className="page-section" style={styles.pageSection}>
      <div style={styles.formWrapper}>
        <form onSubmit={handleSubmit} style={styles.formContainer}>
          <h1 style={styles.heading}>CONTACT US</h1>
          <p style={styles.introText}>
            If you have any suggestions, questions, or just want to say hi, feel free to send us a message below!
          </p>

          <label style={styles.label} htmlFor="name">Name:</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Name"
            style={styles.input}
          />

          <label style={styles.label} htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="juandelacruz@example.com"
            style={styles.input}
          />

          <label style={styles.label} htmlFor="message">Message:</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="Write your message here"
            style={styles.textarea}
            rows={5}
          />

          <button
            type="submit"
            style={hover ? { ...styles.button, ...styles.buttonHover } : styles.button}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
