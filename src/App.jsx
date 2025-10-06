import React from 'react';
import { BrowserRouter as Router, Routes, Route, } from 'react-router-dom';
import { Home } from './Pages/Home';
import { Header } from './Components/Header';
import { Footer } from './Components/Footer';
import { CreatePost } from './Pages/CreatePost';
import { PostDetails } from './Pages/PostDetails';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/post/:id" element={<PostDetails />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
