import React, { useState } from 'react'
import { ShoppingCart, PlusCircle, MinusCircle, CheckCircle, ArrowLeft } from 'lucide-react'

// Single-file React App component implementing a 3-stage e-commerce flow.
// Tailwind CSS must be available in the project for styling to work.

export default function App() {
  // Mock product data
  const initialProduct = {
    id: 'stellar-book',
    name: 'The Complete Guide to Modern Programming',
    price: 49.99,
    description: 'A comprehensive guide covering the latest programming languages, frameworks, and best practices for modern software development.',
    image: 'public/book.png'
  }

  // State
  const [cartItems, setCartItems] = useState([]) // { product, quantity }
  const [currentView, setCurrentView] = useState('product') // 'product' | 'cart' | 'checkout' | 'confirmation'

  // Checkout form state
  const [shipping, setShipping] = useState({ name: '', email: '', address: '' })
  const [payment, setPayment] = useState({ card: '', expiry: '', cvc: '' })

  // Helpers
  const totalQuantity = cartItems.reduce((s, i) => s + i.quantity, 0)

  function addToCart(product, qty = 1) {
    setCartItems(prev => {
      const found = prev.find(p => p.product.id === product.id)
      if (found) {
        return prev.map(p => p.product.id === product.id ? { ...p, quantity: p.quantity + qty } : p)
      }
      return [...prev, { product, quantity: qty }]
    })
  }

  function updateQuantity(productId, delta) {
    setCartItems(prev => {
      return prev
        .map(item => item.product.id === productId ? { ...item, quantity: item.quantity + delta } : item)
        .filter(item => item.quantity > 0)
    })
  }

  function clearCart() {
    setCartItems([])
  }

  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0)
  const shippingCost = cartItems.length > 0 ? 15.0 : 0.0
  const total = subtotal + shippingCost

  function handlePlaceOrder(e) {
    e.preventDefault()
    // Simulate order processing
    clearCart()
    setCurrentView('confirmation')
    // Reset forms
    setShipping({ name: '', email: '', address: '' })
    setPayment({ card: '', expiry: '', cvc: '' })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 bg-white border-b border-gray-200 z-10 px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <h1 className="text-lg sm:text-xl font-semibold text-gray-800">Stellar Store</h1>
          <button
            aria-label="Cart"
            className="relative inline-flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-full shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px]"
            onClick={() => setCurrentView('cart')}
          >
            <ShoppingCart className="w-5 h-5 text-blue-600" />
            <span className="hidden xs:inline text-sm font-medium text-gray-700">Cart</span>
            {totalQuantity > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] h-5 flex items-center justify-center">{totalQuantity}</span>
            )}
          </button>
        </div>
      </header>

      <main className="px-4 py-4 sm:px-6 max-w-lg mx-auto">
        {/* Product View */}
        {currentView === 'product' ? (
          <section className="bg-white">
            {/* Product Image Section */}
            <div className="relative bg-gray-50 rounded-t-2xl sm:rounded-2xl overflow-hidden">
              <div className="flex justify-center items-center p-8 sm:p-12 lg:p-16">
                <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                  <img 
                    src={initialProduct.image} 
                    alt={initialProduct.name} 
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              
              {/* Image indicators/dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
              </div>
            </div>

            {/* Product Details Section */}
            <div className="p-6 sm:p-8 lg:p-10">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 text-center mb-4 tracking-wide">
                {initialProduct.name.toUpperCase()}
              </h1>
              
              <div className="text-center mb-8">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-light text-gray-900">
                  ${initialProduct.price.toFixed(2)}
                </span>
              </div>

              {/* Product Details */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Details:</h3>
                <div className="space-y-2 text-gray-600">
                  <div className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Premium programming guide</span>
                  </div>
                  <div className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Comprehensive coverage of modern frameworks</span>
                  </div>
                  <div className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Updated for 2025 best practices</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8 text-center">
                {initialProduct.description}
              </p>

              {/* Quantity Selector */}
              <div className="flex justify-center mb-8">
                <div className="border border-gray-300 rounded-lg overflow-hidden flex">
                  <button className="px-4 py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium min-w-[44px]">
                    −
                  </button>
                  <div className="px-6 py-3 bg-white border-l border-r border-gray-300 min-w-[60px] text-center font-medium">
                    1
                  </div>
                  <button className="px-4 py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium min-w-[44px]">
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => { addToCart(initialProduct, 1); setCurrentView('cart') }}
                className="w-full bg-black text-white py-4 px-6 text-lg font-medium tracking-wide hover:bg-gray-900 transition-colors duration-200 rounded-lg"
              >
                ADD TO CART
              </button>
            </div>
          </section>
        ) : null}

        {/* Cart View */}
        {currentView === 'cart' ? (
          <section className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-bold">Your Cart</h2>
              <button 
                className="text-sm text-blue-600 hover:text-blue-800 font-medium min-h-[44px] px-3 py-2" 
                onClick={() => setCurrentView('product')}
              >
                Continue Shopping
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">Your cart is empty</p>
                <button 
                  onClick={() => setCurrentView('product')}
                  className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {cartItems.map(item => (
                  <div key={item.product.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 bg-white rounded-lg p-1 shadow-sm">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-contain rounded-md" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 text-base sm:text-lg truncate">{item.product.name}</div>
                      <div className="text-sm text-gray-600 font-medium">${item.product.price.toFixed(2)}</div>
                    </div>
                    <div className="flex items-center gap-3 bg-white rounded-full p-1 shadow-sm">
                      <button 
                        onClick={() => updateQuantity(item.product.id, -1)} 
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                        aria-label="Decrease quantity"
                      >
                        <MinusCircle className="w-5 h-5 text-gray-700" />
                      </button>
                      <div className="px-3 py-1 font-semibold text-lg min-w-[40px] text-center">{item.quantity}</div>
                      <button 
                        onClick={() => updateQuantity(item.product.id, +1)} 
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                        aria-label="Increase quantity"
                      >
                        <PlusCircle className="w-5 h-5 text-gray-700" />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="border-t border-gray-200 pt-6 mt-6">
                  <div className="space-y-3 text-base">
                    <div className="flex justify-between text-gray-700">
                      <div>Subtotal</div>
                      <div className="font-semibold">${subtotal.toFixed(2)}</div>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <div>Shipping</div>
                      <div className="font-semibold">${shippingCost.toFixed(2)}</div>
                    </div>
                    <div className="flex justify-between text-xl font-bold text-gray-900 pt-3 border-t border-gray-200">
                      <div>Total</div>
                      <div>${total.toFixed(2)}</div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button 
                      onClick={() => setCurrentView('checkout')} 
                      className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-green-600 text-white rounded-xl shadow-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-200 min-h-[56px] text-lg font-semibold"
                    >
                      <CheckCircle className="w-6 h-6" />
                      Proceed to Checkout
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        ) : null}

        {/* Checkout View */}
        {currentView === 'checkout' ? (
          <section className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <button 
                onClick={() => setCurrentView('cart')} 
                className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Back to cart"
              >
                <ArrowLeft className="w-5 h-5 text-gray-700" />
              </button>
              <h2 className="text-xl sm:text-2xl font-bold">Checkout</h2>
            </div>

            <form onSubmit={handlePlaceOrder} className="space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-4 text-gray-900">Shipping Information</h3>
                <div className="space-y-4">
                  <input 
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-base" 
                    placeholder="Full name" 
                    value={shipping.name} 
                    onChange={e => setShipping(s => ({ ...s, name: e.target.value }))} 
                    required 
                  />
                  <input 
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-base" 
                    placeholder="Email address" 
                    type="email" 
                    value={shipping.email} 
                    onChange={e => setShipping(s => ({ ...s, email: e.target.value }))} 
                    required 
                  />
                  <textarea 
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-base resize-none" 
                    placeholder="Shipping address" 
                    rows="3"
                    value={shipping.address} 
                    onChange={e => setShipping(s => ({ ...s, address: e.target.value }))} 
                    required 
                  />
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4 text-gray-900">Payment Information</h3>
                <div className="space-y-4">
                  <input 
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-base" 
                    placeholder="Card number (1234 5678 9012 3456)" 
                    value={payment.card} 
                    onChange={e => setPayment(p => ({ ...p, card: e.target.value }))} 
                    required 
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-base" 
                      placeholder="MM/YY" 
                      value={payment.expiry} 
                      onChange={e => setPayment(p => ({ ...p, expiry: e.target.value }))} 
                      required 
                    />
                    <input 
                      className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-base" 
                      placeholder="CVC" 
                      value={payment.cvc} 
                      onChange={e => setPayment(p => ({ ...p, cvc: e.target.value }))} 
                      required 
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-bold text-lg mb-4 text-gray-900">Order Summary</h3>
                <div className="space-y-3 text-base">
                  <div className="flex justify-between text-gray-700">
                    <div>Subtotal</div>
                    <div className="font-semibold">${subtotal.toFixed(2)}</div>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <div>Shipping</div>
                    <div className="font-semibold">${shippingCost.toFixed(2)}</div>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-gray-900 pt-3 border-t border-gray-300">
                    <div>Total</div>
                    <div>${total.toFixed(2)}</div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full mt-6 px-6 py-4 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 min-h-[56px] text-lg font-semibold"
                >
                  Complete Order
                </button>
              </div>
            </form>
          </section>
        ) : null}

        {/* Confirmation View */}
        {currentView === 'confirmation' ? (
          <section className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Order Confirmed!</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Thank you for your purchase. You'll receive a confirmation email shortly with your order details and tracking information.
            </p>
            <div className="space-y-4">
              <button 
                onClick={() => { setCurrentView('product'); clearCart(); }} 
                className="w-full px-6 py-4 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-200 min-h-[56px] text-lg font-semibold"
              >
                Continue Shopping
              </button>
              <p className="text-sm text-gray-500">Order #STE-{Date.now().toString().slice(-6)}</p>
            </div>
          </section>
        ) : null}
      </main>

      <footer className="px-4 py-6 mt-8 text-center text-sm text-gray-400">
        <p>Built with React & Tailwind CSS • Stellar Store Demo</p>
      </footer>
    </div>
  )
}
