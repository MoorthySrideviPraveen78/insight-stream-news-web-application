import React, { useState, useEffect } from 'react';
import { IoSearch } from "react-icons/io5";
import '../styles/Navbar.css';
import { useNavigate } from 'react-router-dom';

const NavbarComponent = () => {
  const [active, setActive] = useState('Home');
  const [search, setSearch] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const navigate = useNavigate();

  const handleSearch = () => {
    if (search) {
      navigate(`/category/${search}`);
      setSearch('');
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Apply/remove dark mode class on body when darkMode state changes
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <div className='navbar'>
      <div className='navbar__logo'>
        <h2 onClick={() => { setActive("Home"); navigate("/") }}>Global News</h2>
      </div>
      <div className='navbar__links'>
        <p className={active === 'Home' ? 'active' : ''} onClick={() => { setActive("Home"); navigate("/") }}>Home</p>
        <p className={active === 'General' ? 'active' : ''} onClick={() => { setActive("General"); navigate("/category/general") }}>General</p>
        <p className={active === 'Technology' ? 'active' : ''} onClick={() => { setActive("Technology"); navigate("/category/technology") }}>Technology</p>
        <p className={active === 'Politics' ? 'active' : ''} onClick={() => { setActive("Politics"); navigate('/category/politics') }}>Politics</p>
        <p className={active === 'Health' ? 'active' : ''} onClick={() => { setActive("Health"); navigate("/category/health") }}>Health</p>
        <p className={active === 'Art & Culture' ? 'active' : ''} onClick={() => { setActive("Art & Culture"); navigate("/category/art&culture") }}>Art & Culture</p>
      </div>
      <div className="navbar__search">
        <input
          className='search-input'
          type="text"
          placeholder="Search"
          onChange={(e) => setSearch(e.target.value)}
          value={search}
        />
        <IoSearch className='search-icon' onClick={handleSearch} />
        </div>
        <button className="dark-mode-toggle" onClick={toggleDarkMode}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    
  );
};

export default NavbarComponent;
