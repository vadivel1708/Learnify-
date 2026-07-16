// import React, { useState } from 'react';
// import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import './App.css';
// import Nav from './component/Nav';
// import Home from './component/Home';
// import Register from './component/Register';
// import Login from './component/Login';
// import Cart from './component/Cart';
// import CourseDetail from './component/CourseDetail';
// import TeachPage from './component/TeachPage';
// import Profile from './component/profile';


// function App() {
//   const [cartItems, setCartItems] = useState([]);

//   const handleAddToCart = (course) => {
//     setCartItems((prevItems) => {
//       if (prevItems.some((item) => item.id === course.id)) {
//         return prevItems; // Prevent duplicates
//       }
//       return [...prevItems, course];
//     });
//   };

//   const handleRemoveFromCart = (courseId) => {
//     setCartItems((prevItems) => prevItems.filter((item) => item.id !== courseId));
//   };

//   const handleClearCart = () => {
//     setCartItems([]);
//   };

//   return (
//     <div>
//       <BrowserRouter>
//         <Nav cartItems={cartItems} />

//         <Routes>
//           <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
//           <Route path="/home" element={<Home onAddToCart={handleAddToCart} />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route 
//             path="/cart" 
//             element={
//               <Cart 
//                 cartItems={cartItems} 
//                 onRemoveFromCart={handleRemoveFromCart} 
//                 onClearCart={handleClearCart}
//               />
//             } 
//           />
//           <Route path="/teach" element={<TeachPage />} />
//           <Route 
//             path="/course/:id" 
//             element={<CourseDetail onAddToCart={handleAddToCart} />} 
//           />
//           <Route path="/profile" element={<Profile/>}/>
//         </Routes>
//       </BrowserRouter>
//     </div>
//   );
// }





// import React, { useState } from 'react';
// import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import './App.css';
// import Nav from './component/Nav';
// import Home from './component/Home';
// import Register from './component/Register';
// import Login from './component/Login';
// import Cart from './component/Cart';
// import CourseDetail from './component/CourseDetail';
// import TeachPage from './component/TeachPage';
// import Profile from './component/profile';

// function App() {
//   const [cartItems, setCartItems] = useState([]);

//   const handleAddToCart = (course) => {
//     setCartItems((prevItems) => {
//       if (prevItems.some((item) => item.id === course.id)) {
//         return prevItems;
//       }
//       return [...prevItems, course];
//     });
//   };

//   const handleRemoveFromCart = (courseId) => {
//     setCartItems((prevItems) => prevItems.filter((item) => item.id !== courseId));
//   };

//   const handleClearCart = () => {
//     setCartItems([]);
//   };

//   // Shared logout logic: clears auth + cart together
//   const handleLogout = () => {
//     localStorage.removeItem('currentUser');
//     setCartItems([]);
//     window.dispatchEvent(new Event('authChange'));
//   };

//   return (
//     <div>
//       <BrowserRouter>
//         <Nav cartItems={cartItems} onLogout={handleLogout} />

//         <Routes>
//           <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
//           <Route path="/home" element={<Home onAddToCart={handleAddToCart} />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route
//             path="/cart"
//             element={
//               <Cart
//                 cartItems={cartItems}
//                 onRemoveFromCart={handleRemoveFromCart}
//                 onClearCart={handleClearCart}
//               />
//             }
//           />
//           <Route path="/teach" element={<TeachPage />} />
//           <Route
//             path="/course/:id"
//             element={<CourseDetail onAddToCart={handleAddToCart} />}
//           />
//           <Route path="/profile" element={<Profile onLogout={handleLogout} />} />
//         </Routes>
//       </BrowserRouter>
//     </div>
//   );
// }

// export default App;





import React, { useState } from 'react';
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import './App.css';
import Nav from './component/Nav';
import Home from './component/Home';
import Register from './component/Register';
import Login from './component/Login';
import Cart from './component/Cart';
import CourseDetail from './component/CourseDetail';
import TeachPage from './component/TeachPage';
import Profile from './component/profile';

// Small wrapper so we can use useNavigate inside App (App itself is outside BrowserRouter context otherwise)
function AppContent() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  const handleAddToCart = (course) => {
    const currentUser = localStorage.getItem('currentUser');

    if (!currentUser) {
      Swal.fire({
        title: 'Login Required',
        text: 'Please log in to add courses to your cart.',
        icon: 'warning',
        confirmButtonText: 'Go to Login',
      }).then(() => {
        navigate('/login');
      });
      return;
    }

    setCartItems((prevItems) => {
      if (prevItems.some((item) => item.id === course.id)) {
        return prevItems;
      }
      return [...prevItems, course];
    });
  };

  const handleRemoveFromCart = (courseId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== courseId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCartItems([]);
    window.dispatchEvent(new Event('authChange'));
  };

  return (
    <div>
      <Nav cartItems={cartItems} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
        <Route path="/home" element={<Home onAddToCart={handleAddToCart} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              onRemoveFromCart={handleRemoveFromCart}
              onClearCart={handleClearCart}
            />
          }
        />
        <Route path="/teach" element={<TeachPage />} />
        <Route
          path="/course/:id"
          element={<CourseDetail onAddToCart={handleAddToCart} />}
        />
        <Route path="/profile" element={<Profile onLogout={handleLogout} />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
