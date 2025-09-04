// CategoryContext.js
import { createContext, useContext, useState } from 'react';

// bikin context
const CategoryContext = createContext();

// provider untuk bungkus app
export const CategoryProvider = ({ children }) => {
  const [activeCategory, setActiveCategory] = useState('1'); // default

  return (
    <CategoryContext.Provider value={{ activeCategory, setActiveCategory }}>
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategory = () => useContext(CategoryContext);
