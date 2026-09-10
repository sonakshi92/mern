import React, { useState } from 'react';

const ContextApi = React.createContext();

export default ContextApi;


// import React, { createContext, useContext, useState } from 'react';

// const ThemeContext = createContext(null);

// function ThemeProvider({ children }) {
//   const [theme, setTheme] = useState('light');

//   const toggleTheme = () => {
//     setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
//   };

//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// }

// function ThemeContent() {
//   const { theme, toggleTheme } = useContext(ThemeContext);

//   return (
//     <div
//       style={{
//         padding: '20px',
//         backgroundColor: theme === 'light' ? '#f4f4f4' : '#1f1f1f',
//         color: theme === 'light' ? '#111' : '#fff',
//         borderRadius: '12px',
//         textAlign: 'center',
//         maxWidth: '400px',
//         margin: '40px auto',
//         boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
//       }}
//     >
//       <h2>Context API Example</h2>
//       <p>Current theme: {theme}</p>
//       <button
//         onClick={toggleTheme}
//         style={{
//           padding: '10px 16px',
//           border: 'none',
//           borderRadius: '8px',
//           cursor: 'pointer',
//           backgroundColor: theme === 'light' ? '#111' : '#fff',
//           color: theme === 'light' ? '#fff' : '#111',
//           fontWeight: 'bold',
//         }}
//       >
//         Toggle Theme
//       </button>
//     </div>
//   );
// }

// export default function ContextApiExample() {
//   return (
//     <ThemeProvider>
//       <ThemeContent />
//     </ThemeProvider>
//   );
// }
