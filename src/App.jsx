import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('Sending your message...');
    
    const response = await fetch('https://formspree.io/f/FORMSPREE_ID', {
      method: 'POST',
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        message: formData.message,
        _replyto: formData.email
      }),
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      setFormStatus('✨ Thank you! Your message has been received. I\'ll get back to you shortly.');
      setFormData({ name: '', email: '', message: '' });
    } else {
      setFormStatus('⚠️ Something went wrong. Please reach me directly via WhatsApp or email.');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">Esther Maloba</div>
          <div className="nav-links">
            <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
            <button onClick={() => scrollToSection('services')} className="nav-link">Services</button>
            <button onClick={() => scrollToSection('expertise')} className="nav-link">Expertise</button>
            <button onClick={() => scrollToSection('contact')} className="nav-link">Connect</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">✨ Available for Full-Time Opportunities</div>
          <h1 className="hero-title">
            Esther Maloba Mikhali
          </h1>
          <p className="hero-subtitle">
            Customer Service Representative | Growth-Driven Support Specialist
          </p>
          <p className="hero-description">
            Transforming customer interactions into exceptional experiences through clear communication, 
            empathy, and solution-focused support. Based in Nairobi, ready to elevate your team's service standards.
          </p>
          <div className="hero-buttons">
            <a 
              href="https://wa.me/254758232499" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
            >
              <span className="btn-icon">💬</span>
              Chat on WhatsApp
            </a>
            <button onClick={() => scrollToSection('contact')} className="btn btn-secondary">
              <span className="btn-icon">📧</span>
              Send a Message
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">3+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Attendance Record</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">Fast</div>
              <div className="stat-label">Response Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">Your partner in delivering outstanding customer experiences</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                I'm a growth-driven Customer Service Representative with a Bachelor's degree in Education Science 
                from Mount Kenya University. My approach combines strong communication skills with genuine empathy 
                to create meaningful connections with every customer interaction.
              </p>
              <p>
                Through my experience in peer support and community outreach programs, I've developed exceptional 
                problem-solving abilities and the capacity to work independently while maintaining consistent, 
                high-quality results. I thrive in fast-paced environments and adapt quickly to new systems and processes.
              </p>
              <p>
                What sets me apart is my commitment to continuous learning and my passion for helping others succeed. 
                I don't just resolve issues—I create positive experiences that build lasting relationships between 
                businesses and their customers.
              </p>
            </div>
            <div className="about-highlights">
              <div className="highlight-card">
                <div className="highlight-icon">🎯</div>
                <h3>Solution-Focused Approach</h3>
                <p>I identify challenges quickly and deliver practical solutions that improve customer satisfaction</p>
              </div>
              <div className="highlight-card">
                <div className="highlight-icon">🚀</div>
                <h3>Growth-Driven Mindset</h3>
                <p>Eager to learn, adapt, and master new platforms while contributing to long-term team success</p>
              </div>
              <div className="highlight-card">
                <div className="highlight-icon">⭐</div>
                <h3>Reliable Performance</h3>
                <p>Consistent attendance, punctuality, and commitment to delivering exceptional work every day</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How I Support Your Business</h2>
            <p className="section-subtitle">Comprehensive customer service solutions tailored to your needs</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">📧</div>
              <h3>Email Support</h3>
              <p>
                Crafting professional, solution-based email responses that address customer concerns 
                with clarity and empathy while maintaining your brand voice.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">📞</div>
              <h3>Phone Support</h3>
              <p>
                Providing warm, efficient phone assistance that resolves issues quickly while 
                creating positive experiences that keep customers coming back.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">💬</div>
              <h3>Live Chat Support</h3>
              <p>
                Delivering real-time support through messaging platforms with fast response times 
                and clear communication that meets customers where they are.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎥</div>
              <h3>Video Support</h3>
              <p>
                Conducting professional video consultations via Zoom to provide personalized 
                assistance and build stronger connections with customers.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔍</div>
              <h3>Issue Resolution</h3>
              <p>
                Applying critical thinking and problem-solving skills to identify root causes 
                and implement effective solutions that prevent future issues.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">📊</div>
              <h3>Feedback Management</h3>
              <p>
                Gathering and analyzing customer feedback to share insights that help improve 
                services, processes, and overall customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tools & Expertise Section */}
      <section id="expertise" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Technical Skills & Tools</h2>
            <p className="section-subtitle">Equipped with the right tools and ready to master more</p>
          </div>
          <div className="tools-grid">
            <div className="tool-category">
              <h3 className="tool-category-title">
                <span className="tool-category-icon">💻</span>
                Communication Platforms
              </h3>
              <div className="tool-tags">
                <span className="tool-tag">Zoom Video</span>
                <span className="tool-tag">Slack</span>
                <span className="tool-tag">Email</span>
                <span className="tool-tag">Phone Support</span>
                <span className="tool-tag">Messaging Apps</span>
              </div>
            </div>
            <div className="tool-category">
              <h3 className="tool-category-title">
                <span className="tool-category-icon">🎯</span>
                Ready to Master
              </h3>
              <div className="tool-tags">
                <span className="tool-tag">Zendesk</span>
                <span className="tool-tag">Freshdesk</span>
                <span className="tool-tag">Intercom</span>
                <span className="tool-tag">G Suite</span>
                <span className="tool-tag">CRM Systems</span>
              </div>
            </div>
            <div className="tool-category">
              <h3 className="tool-category-title">
                <span className="tool-category-icon">⚙️</span>
                Technical Setup
              </h3>
              <div className="tool-tags">
                <span className="tool-tag">Core i3, 8GB RAM</span>
                <span className="tool-tag">15Mbps Internet</span>
                <span className="tool-tag">Backup ISP</span>
                <span className="tool-tag">HD Webcam</span>
                <span className="tool-tag">Professional Setup</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Hire Me Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Makes Me Different</h2>
            <p className="section-subtitle">The qualities that drive exceptional customer service results</p>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-number">01</div>
              <h3>Growth-Driven Excellence</h3>
              <p>
                I approach every role with a mindset of continuous improvement, actively seeking 
                feedback and learning opportunities to enhance my skills and your customer experience.
              </p>
            </div>
            <div className="why-card">
              <div className="why-number">02</div>
              <h3>Independent & Reliable</h3>
              <p>
                I work effectively with minimal supervision while maintaining exceptional standards. 
                Perfect attendance record and consistent punctuality you can count on.
              </p>
            </div>
            <div className="why-card">
              <div className="why-number">03</div>
              <h3>Fast-Paced Adaptability</h3>
              <p>
                I thrive in dynamic environments, quickly adapting to changes and mastering new 
                systems while maintaining the quality and speed your customers expect.
              </p>
            </div>
            <div className="why-card">
              <div className="why-number">04</div>
              <h3>Genuine Empathy</h3>
              <p>
                My background in peer support and community outreach has honed my ability to 
                connect authentically with people from diverse backgrounds and situations.
              </p>
            </div>
            <div className="why-card">
              <div className="why-number">05</div>
              <h3>Critical Problem-Solver</h3>
              <p>
                I combine strong analytical skills with creative thinking to resolve complex 
                issues efficiently, turning challenges into opportunities for improvement.
              </p>
            </div>
            <div className="why-card">
              <div className="why-number">06</div>
              <h3>Long-Term Commitment</h3>
              <p>
                I'm seeking a position with growth potential where I can build expertise, 
                contribute to team success, and develop alongside your organization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">My Support Process</h2>
            <p className="section-subtitle">A proven approach to delivering consistent, quality service</p>
          </div>
          <div className="process-steps">
            <div className="process-step">
              <div className="process-step-number">1</div>
              <div className="process-step-content">
                <h3>Listen & Understand</h3>
                <p>
                  I start by actively listening to fully understand the customer's needs, concerns, 
                  and expectations before offering solutions.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step-number">2</div>
              <div className="process-step-content">
                <h3>Analyze & Strategize</h3>
                <p>
                  Using critical thinking skills, I identify the root cause and determine the 
                  most effective approach to resolve the issue.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step-number">3</div>
              <div className="process-step-content">
                <h3>Execute & Communicate</h3>
                <p>
                  I implement solutions while keeping customers informed with clear, timely 
                  communication throughout the resolution process.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step-number">4</div>
              <div className="process-step-content">
                <h3>Follow Up & Improve</h3>
                <p>
                  I ensure complete satisfaction, gather feedback, and document insights to 
                  continuously enhance the support experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Availability Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Availability & Location</h2>
            <p className="section-subtitle">Ready to support your team's schedule</p>
          </div>
          <div className="availability-content">
            <div className="availability-card">
              <div className="availability-icon">🌍</div>
              <h3>Location</h3>
              <p>Nairobi, Kenya</p>
              <p className="availability-detail">East Africa Time (EAT) - UTC+3</p>
            </div>
            <div className="availability-card">
              <div className="availability-icon">⏰</div>
              <h3>Working Hours</h3>
              <p>Flexible Schedule</p>
              <p className="availability-detail">Available for full-time positions with various shift options</p>
            </div>
            <div className="availability-card">
              <div className="availability-icon">🚀</div>
              <h3>Start Date</h3>
              <p>Immediate Availability</p>
              <p className="availability-detail">Ready to onboard and contribute from day one</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Let's Start a Conversation</h2>
            <p className="section-subtitle">Choose your preferred way to connect</p>
          </div>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-intro">
                <h3>Ready to enhance your customer service?</h3>
                <p>
                  I'm excited to discuss how I can contribute to your team's success. 
                  Whether you have questions about my experience or want to explore how 
                  we can work together, I'm here to help.
                </p>
              </div>
              <div className="contact-methods">
                <a href="https://wa.me/254758232499" className="contact-method" target="_blank" rel="noopener noreferrer">
                  <div className="contact-method-icon">💬</div>
                  <div className="contact-method-content">
                    <h4>WhatsApp</h4>
                    <p>+254 758 232 499</p>
                    <span className="contact-method-badge">Fastest Response</span>
                  </div>
                </a>
                <a href="mailto:malobae484@gmail.com" className="contact-method">
                  <div className="contact-method-icon">📧</div>
                  <div className="contact-method-content">
                    <h4>Email</h4>
                    <p>malobae484@gmail.com</p>
                    <span className="contact-method-badge">Professional Inquiries</span>
                  </div>
                </a>
                <a href="tel:+254758232499" className="contact-method">
                  <div className="contact-method-icon">📞</div>
                  <div className="contact-method-content">
                    <h4>Phone</h4>
                    <p>+254 758 232 499</p>
                    <span className="contact-method-badge">Direct Call</span>
                  </div>
                </a>
              </div>
            </div>
            <div className="contact-form-container">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Tell me about your customer service needs or ask any questions..."
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  <span className="btn-icon">✨</span>
                  Send Message
                </button>
                {formStatus && <p className="form-status">{formStatus}</p>}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Esther Maloba Mikhali</h3>
              <p>Customer Service Representative</p>
              <p className="footer-tagline">Creating exceptional customer experiences, one interaction at a time.</p>
            </div>
            <div className="footer-section">
              <h4>Quick Connect</h4>
              <div className="footer-links">
                <a href="mailto:malobae484@gmail.com">Email</a>
                <a href="https://wa.me/254758232499" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <a href="tel:+254758232499">Call</a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Location</h4>
              <p>Nairobi, Kenya</p>
              <p>Available for remote work</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Esther Maloba Mikhali. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
