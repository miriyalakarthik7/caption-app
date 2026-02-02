
import React, { useState } from 'react';
import './App.css';
import { HiMenuAlt2, HiX } from "react-icons/hi";
import { FiChevronDown, FiUser, FiSettings, FiUpload, FiStar, FiInfo, FiShield, FiCpu, FiMic, FiMoon, FiSun } from "react-icons/fi";
import { FaGoogle, FaMicrosoft, FaApple } from "react-icons/fa";
import { MdSubtitles } from "react-icons/md";


function App() {
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showFileOptions, setShowFileOptions] = useState(false);
  const [showLangOptions, setShowLangOptions] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const languages = ['English', 'Spanish', 'French', 'German', 'Hindi'];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleFileOptions = () => setShowFileOptions(!showFileOptions);
  const toggleLangOptions = () => setShowLangOptions(!showLangOptions);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleMicClick = () => {
    setIsListening(!isListening);
  };

  const handleLoginClick = () => {
    setIsMenuOpen(false); // Close menu
    setShowLoginModal(true);
  };

  return (
    <div className={`app-container ${isDarkMode ? 'dark-mode' : ''}`}>
      {/* Sidebar Overlay */}
      <div className={`sidebar-overlay ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu}>
        <div className="sidebar" onClick={(e) => e.stopPropagation()}>
          <div className="sidebar-header">
            <div className="sidebar-logo">
              <span className="logo-text">CaptionAI</span>
            </div>
            <button className="close-btn" onClick={toggleMenu}><HiX size={20} /></button>
          </div>
          <ul className="sidebar-menu">
            <li className="menu-item" onClick={handleLoginClick}><FiUser className="menu-icon" /> Login</li>
            <li className="menu-item"><FiShield className="menu-icon" /> Privacy Policy</li>
            <li className="menu-item"><FiSettings className="menu-icon" /> Settings</li>
            <li className="menu-item highlight"><FiStar className="menu-icon" /> Upgrade to Pro</li>
          </ul>
          <div className="sidebar-footer">
            <div className="menu-item logout"><FiUser className="menu-icon" /> Log Out</div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="header">
        <button className="icon-button" onClick={toggleMenu}>
          <HiMenuAlt2 size={28} color="#000" />
        </button>
      </header>

      <main className="main-content">
        {/* File Selection */}
        <div className="file-selector-container">
          <div className="file-selector" onClick={toggleFileOptions}>
            <span className="file-selector-text">Choose File from device</span>
            <FiChevronDown className="chevron-icon" />
          </div>
          {showFileOptions && (
            <div className="dropdown-options file-options">
              <div className="option-item"><FiUpload className="option-icon" /> Upload MP3</div>
              <div className="option-item"><FiUpload className="option-icon" /> Upload MP4</div>
            </div>
          )}
        </div>

        {/* Generate Button */}
        <button className="generate-button">
          Generate
        </button>


        {/* Tap to Speak Button */}
        <div className="tap-to-speak-container">
          <button
            className={`tap-to-speak-button ${isListening ? 'listening' : ''}`}
            onClick={handleMicClick}
          >
            {isListening ? (
              <FiMic size={50} />
            ) : (
              "Tap to Speak"
            )}
          </button>
        </div>

        {isListening && <p className="listening-text">Listening...</p>}

        {/* Language Selector */}
        <div className="language-selector-container">
          <div className="language-selector" onClick={toggleLangOptions}>
            <span>{selectedLanguage}</span>
            <FiChevronDown className="chevron-icon-small" />
          </div>
          {showLangOptions && (
            <div className="dropdown-options lang-options">
              {languages.map(lang => (
                <div
                  key={lang}
                  className="option-item"
                  onClick={() => {
                    setSelectedLanguage(lang);
                    setShowLangOptions(false);
                  }}
                >
                  {lang}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Caption Area */}
        <div className="caption-area">
          <p className="caption-placeholder">Captions display here....</p>
        </div>
      </main>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="login-modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setShowLoginModal(false)}><HiX size={20} /></button>
            <h2>Welcome Back</h2>
            <p>Log in to save your captions and settings</p>

            <button className="social-login-btn">
              <FaGoogle className="social-icon" color="#DB4437" /> Continue with Google
            </button>
            <button className="social-login-btn">
              <FaMicrosoft className="social-icon" color="#00A4EF" /> Continue with Microsoft
            </button>
            <button className="social-login-btn">
              <FaApple className="social-icon" color="#000" /> Continue with Apple
            </button>

            <div className="divider"><span>OR</span></div>

            <div className="register-link">
              New user? <span>Register</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
