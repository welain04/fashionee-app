import { useState, useEffect } from 'react'

import data from './products.json'

import Header from './components/Header'
import ContentBlock from './components/ContentBlock'
import Footer from './components/Footer'
import PageContent from './components/PageContent'

import './App.css'

const PRODUCTS = data.products

function App() {
  const [currentPage, setCurrentPage] = useState('showcase');

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);
  // localStorage.removeItem('cart')

  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);


  const handlePageChange = (page) => {
    setCurrentPage(page);
  }

  return (
    <>
      <Header onPageChange={handlePageChange} favoritesCounter={favorites.length} CartCounter={cart.length} />
      <ContentBlock
        page={currentPage}
        onPageChange={handlePageChange}
      />
      <PageContent page={currentPage} cart={cart} setCart={setCart} favorites={favorites}
        setFavorites={setFavorites} products={PRODUCTS} />
      <Footer />
    </>
  )
}

export default App
