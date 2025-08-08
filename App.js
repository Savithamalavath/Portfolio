import React, { useState } from 'react';
import './App.css';
import { FaEllipsisV } from 'react-icons/fa';
import profilePic from './savithaa.jpg';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'about':
        return (
          <div className="section">
            <button className="back-button" onClick={() => setActiveSection('home')}>
              ⬅ Back
            </button>
            <h2>🧕 About Me</h2>
            <p>
              I’m Savithaa, a passionate and detail-oriented developer with a strong interest in building smart, user-centric web applications. I enjoy turning ideas into real, functional, and clean interfaces using technologies like React, HTML and CSS. I'm currently diving deep into the world of AI and software development, aiming to create solutions that truly make a difference.

I believe in continuous learning, and I’m actively exploring areas like AI integration, career counseling apps, and eco-friendly tech projects. Whether it's solving complex problems or designing sleek UIs, I approach every challenge with curiosity and dedication..
            </p>

            <p className="resume-download">
              📄 <a href="/Savithaa_Resume.pdf" download target="_blank" rel="noreferrer">
                Download My Resume
              </a>
            </p>

            <div className="tools-icons">
              <h3>💻 Tools & Languages Known</h3>
              <div className="icon-row">
                <div className="icon" title="Java"><i className="devicon-java-plain colored"></i></div>
                <div className="icon" title="Python"><i className="devicon-python-plain colored"></i></div>
                <div className="icon" title="C Language"><i className="devicon-c-plain colored"></i></div>
                <div className="icon" title="React.js"><i className="devicon-react-original colored"></i></div>
                <div className="icon" title="CSS3"><i className="devicon-css3-plain colored"></i></div>
                <div className="icon" title="HTML5"><i className="devicon-html5-plain colored"></i></div>
                <div className="icon" title="Git"><i className="devicon-git-plain colored"></i></div>
              </div>
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="section">
            <button className="back-button" onClick={() => setActiveSection('home')}>⬅ Back</button>
            <h2>💼 Projects</h2>
            <ul>
              <li><strong>Image Processing Through Alarming</strong> – Real-time motion detection system using OpenCV that raises an automatic alarm when visual activity is detected.<br /> 🛠 Tech Stack: Python · OpenCV · NumPy</li>
              <li><strong>Deep Skin</strong> – Deep Skin is a smart AI tool that scans skin images to detect issues like acne, pigmentation, or rashes using deep learning. Just upload a photo, and it gives you instant results  fast, accurate, and awareness-focused.<br />🛠 Python, TensorFlow, Keras, OpenCV, Streamlit</li>
              <li><strong>Personal Portfolio</strong> – A sleek React-based portfolio showcasing my journey as a developer, featuring my projects, certifications, and education in one place.<br />🧰 Tech Stack: React · HTML · CSS · JavaScript</li>
            </ul>
          </div>
        );

      case 'certificates':
        return (
          <div className="section">
            <button className="back-button" onClick={() => setActiveSection('home')}>⬅ Back</button>
            <h2>📜 Certificates</h2>
            <ul>
              <li>Cisco - Python Programming</li>
              <li>Cisco - Cisco C Advanced</li>
              <li>Infosys Springboard - Software Engineering and ALM</li>
              <li>Infosys Springboard - Introduction to Data Science</li>
              <li>Accenture - Software Engineering and Job Simulation</li>
              <li>Vidyadhan Foundation – National Scholarship</li>
              <li>Cambridge English Assessment – C1 Level</li>
            </ul>
          </div>
        );

      case 'education':
        return (
          <div className="section">
            <button className="back-button" onClick={() => setActiveSection('home')}>⬅ Back</button>
            <h2>🎓 Education</h2>
            <ul className="edu-list">
              <li>
                <strong>B.Tech – CSE (Data Science)</strong><br />
                Malla Reddy Engineering College for Women<br />
                2023 – Present | CGPA: 8.7
              </li>
              <li>
                <strong>Intermediate</strong><br />
                C.V. Raman Junior College, Armoor<br />
                2023 | Marks: 794 / 1000
              </li>
              <li>
                <strong>High School</strong><br />
                KGB Vidyalayam, Rudrur, Nizamabad<br />
                2021 | CGPA: 9.8
              </li>
            </ul>
          </div>
        );

      default:
        return (
          <div className="home">
            <div className="top-bar">
              <FaEllipsisV className="menu-icon" onClick={() => setActiveSection('menu')} />
            </div>
            <img src={profilePic} alt="Malavath Savithaa" className="profile-pic" />
            <h1 className="name">Hello, I'm <span>Malavath Savithaa</span></h1>
            <h2 className="title">Aspiring Data Analyst</h2>
            <p className="tagline">Turning raw data into impactful stories 💡</p>
            <p className="contact">📧 savitha0686@gmail.com | 📱 9704180058</p>
            <p className="linkedin">
              🔗 <a href="https://www.linkedin.com/in/malavath-savitha" target="_blank" rel="noreferrer">
                Let’s connect on LinkedIn
              </a>
            </p>
          </div>
        );
    }
  };

  const renderMenu = () => (
    <div className="dropdown">
      <p onClick={() => setActiveSection('about')}>About</p>
      <p onClick={() => setActiveSection('projects')}>Projects</p>
      <p onClick={() => setActiveSection('certificates')}>Certificates</p>
      <p onClick={() => setActiveSection('education')}>Education</p>
      <p onClick={() => setActiveSection('home')}>Back to Home</p>
    </div>
  );

  return (
    <div className="App">
      {activeSection === 'menu' ? renderMenu() : renderSection()}
    </div>
  );
}

export default App;