import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

interface DropdownItem {
  id: number;
  link: string;
  title: string;
}

interface DropdownMenuProps {
  title: string;
  items: DropdownItem[];
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({ title, items }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleMouseEnter = () => {
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
  };

  return (
    <li 
      className="nav-item dropdown"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <a 
        className="nav-link dropdown-toggle" 
        href="#" 
        role="button" 
        data-bs-toggle="dropdown" 
        aria-expanded="false"
        style={{ cursor: 'pointer' }}
      >
        {title}
      </a>
      <ul className={`dropdown-menu ${isOpen ? 'show' : ''}`}>
        {items.map((item) => (
          <li key={item.id}>
            <NavLink 
              className="dropdown-item" 
              to={item.link}
              onClick={() => setIsOpen(false)}
            >
              {item.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  );
};

export default DropdownMenu;
