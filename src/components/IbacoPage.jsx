import React, { useState, useEffect } from 'react'
import { MapPin, Clock, Instagram, IceCream, Star } from 'lucide-react'
import { FLAVORS } from '../data/flavors'
import FlavorCard from './FlavorCard'
import DripDivider from './DripDivider'
import qrImage from '../assets/images/IMG_20260731_100801.jpg.jpeg'

export default function IbacoPage() {
  const [cartItems, setCartItems] = useState([])

  const addToCart = (flavor) => {
    setCartItems((current) => {
      const existing = current.find((item) => item.name === flavor.name)
      if (existing) {
        return current.map((item) =>
          item.name === flavor.name ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...current, { ...flavor, quantity: 1 }]
    })
  }

  const removeFromCart = (flavorName) => {
    setCartItems((current) =>
      current
        .map((item) =>
          item.name === flavorName ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const completeOrder = () => {
    if (cartItems.length === 0) return

    const summary = {
      id: `IBACO-${Date.now()}`,
      date: new Date().toLocaleString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false,
      }),
      items: cartItems,
      paymentMethod,
      shippingDetails,
      subtotal: cartTotal,
      total: cartTotal,
    }

    setOrderSummary(summary)
    setCartItems([])
    setCheckoutStep(0)
    setPaymentMethod('COD')
    setShippingDetails({ name: '', phone: '', street: '', city: '', pincode: '' })
  }

  const [paymentMethod, setPaymentMethod] = useState('COD')
  const [cartVisible, setCartVisible] = useState(false)
  const [checkoutStep, setCheckoutStep] = useState(0)
  const [shippingDetails, setShippingDetails] = useState({ name: '', phone: '', street: '', city: '', pincode: '' })
  const [orderSummary, setOrderSummary] = useState(null)

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cartItems.reduce((sum, item) => {
    const price = Number(item.price.replace(/[^0-9]/g, ''))
    return sum + price * item.quantity
  }, 0)

  const upiPaymentUri = cartTotal > 0
    ? `upi://pay?pa=ibaco@upi&pn=Ibaco&am=${cartTotal.toFixed(2)}&cu=INR`
    : ''

  useEffect(() => {
    if (cartVisible) {
      document.getElementById('cartPage')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [cartVisible, checkoutStep])

  return (
    <div style={{ background: '#1A0E08', minHeight: '100vh' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Work+Sans:wght@400;500;600&display=swap');`}</style>

      <header className="sticky top-0 z-20 backdrop-blur-sm" style={{ background: '#1A0E08cc', borderBottom: '1px solid #2E1A10' }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <IceCream size={22} color="#D4A83D" />
            <span style={{ fontFamily: "'Fraunces', serif", color: '#F7EEDD', fontSize: 20, letterSpacing: 1 }}>
              IBACO
            </span>
          </div>
          <nav className="hidden sm:flex gap-8 text-sm" style={{ fontFamily: "'Work Sans', sans-serif", color: '#C9B7A2' }}>
            <a
              href="#cartPage"
              className="hover:text-[#D4A83D] transition-colors"
              onClick={(e) => {
                e.preventDefault()
                setCartVisible(true)
                setCheckoutStep(0)
              }}
            >
              Your cart
            </a>
          </nav>
        </div>
      </header>

      <section className="relative px-6 pt-16 pb-10 text-center overflow-hidden">
        <h1 className="text-5xl sm:text-6xl leading-tight mb-5" style={{ fontFamily: "'Fraunces', serif", color: '#F7EEDD' }}>
          I Believe Ambrosia<br />Comes Only <span style={{ color: '#D4A83D' }}>from Ibaco</span>
        </h1>
        <p className="max-w-md mx-auto text-base mb-8" style={{ color: '#C9B7A2', fontFamily: "'Work Sans', sans-serif" }}>
          Small-batch ice cream, churned slow and served generous. Eight signature
          scoops, made fresh every morning.
        </p>
        <a
          href="/#flavors"
          className="inline-block px-7 py-3 rounded-full text-sm transition-transform hover:scale-105"
          style={{ background: '#D4A83D', color: '#1A0E08', fontFamily: "'Work Sans', sans-serif", fontWeight: 600 }}
          onClick={(e) => {
            e.preventDefault()
            setCartVisible(false)
            window.location.href = '/#flavors'
          }}
        >
          Explore the flavors
        </a>
      </section>

      <DripDivider />

      <section id="story" className="px-6 py-14" style={{ background: '#1A0E08' }}>
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-8 text-center">
          {[
            { label: 'Flavors on rotation', value: '8' },
            { label: 'Hours churned daily', value: '5am' },
            { label: 'Scoop, no shortcuts', value: '100%' },
          ].map((s) => (
            <div key={s.label}>
              <div style={{ fontFamily: "'Fraunces', serif", color: '#D4A83D', fontSize: 34 }}>{s.value}</div>
              <div className="text-sm mt-1" style={{ color: '#8A7361', fontFamily: "'Work Sans', sans-serif" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {!cartVisible ? (
        <>
          <section id="flavors" className="px-6 py-10" style={{ background: '#150B06' }}>
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl mb-8 text-center" style={{ fontFamily: "'Fraunces', serif", color: '#F7EEDD' }}>
                This week's scoops
              </h2>
              <div className="flavor-grid">
                {FLAVORS.map((f) => (
                  <FlavorCard key={f.name} flavor={f} onAddToCart={addToCart} />
                ))}
              </div>
            </div>
          </section>

        </>
      ) : (
        <section id="cartPage" className="px-6 py-10" style={{ background: '#1A0E08' }}>
          <div className="max-w-6xl mx-auto cart-section">
            {orderSummary ? (
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: '#D4A83D', fontFamily: "'Fraunces', serif", fontSize: 28, marginBottom: '0.75rem' }}>
                  Order complete
                </div>
                <div style={{ color: '#F7EEDD', marginBottom: '0.75rem' }}>
                  Thank you, {orderSummary.shippingDetails.name || 'Customer'}! Your order is confirmed.
                </div>
                <div style={{ color: '#C9B7A2', marginBottom: '1.5rem' }}>
                  Order ID: {orderSummary.id} · {orderSummary.date}
                </div>
                <div style={{ textAlign: 'left', background: '#2D1F16', padding: '1.5rem', borderRadius: 16 }}>
                  <div style={{ color: '#F7EEDD', fontFamily: "'Fraunces', serif", fontSize: 18, marginBottom: '1rem' }}>Bill summary</div>
                  {orderSummary.items.map((item) => (
                    <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', color: '#C9B7A2' }}>
                      <div>
                        <div style={{ fontFamily: "'Fraunces', serif", color: '#F7EEDD' }}>{item.name}</div>
                        <div style={{ fontSize: 12 }}>Qty: {item.quantity}</div>
                      </div>
                      <div>₹{(Number(item.price.replace(/[^0-9]/g, '')) * item.quantity).toLocaleString('en-IN')}</div>
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid #4A392C', margin: '1rem 0' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#C9B7A2', marginBottom: '0.5rem' }}>
                    <span>Subtotal</span>
                    <span>₹{orderSummary.subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#C9B7A2', marginBottom: '0.5rem' }}>
                    <span>Payment</span>
                    <span>{orderSummary.paymentMethod}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#F7EEDD', fontWeight: 700, marginTop: '0.75rem' }}>
                    <span>Total</span>
                    <span>₹{orderSummary.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <button
                    type="button"
                    className="checkout-button"
                    style={{ padding: '0.85rem 1.25rem', borderRadius: '999px', background: '#2D1F16', color: '#F7EEDD', border: '1px solid #4A392C' }}
                    onClick={() => {
                      setOrderSummary(null)
                      setCartVisible(false)
                    }}
                  >
                    Continue shopping
                  </button>
                </div>
              </div>
            ) : checkoutStep === 0 ? (
              <>
                <div className="cart-header">
                  <div>
                    <div style={{ color: '#F7EEDD', fontFamily: "'Fraunces', serif", fontSize: 24 }}>
                      Your cart
                    </div>
                    <div style={{ color: '#8A7361', fontFamily: "'Work Sans', sans-serif" }}>
                      {cartCount} item{cartCount === 1 ? '' : 's'} added
                    </div>
                  </div>
                  <div style={{ color: '#D4A83D', fontFamily: "'Fraunces', serif", fontSize: 20 }}>
                    ₹{cartTotal.toLocaleString('en-IN')}
                  </div>
                </div>

                {cartItems.length === 0 ? (
                  <div className="cart-empty" style={{ color: '#C9B7A2', fontFamily: "'Work Sans', sans-serif" }}>
                    Your cart is empty. Add a flavor to begin!
                  </div>
                ) : (
                  <>
                    <div className="cart-items">
                      {cartItems.map((item) => (
                        <div key={item.name} className="cart-item">
                          <div>
                            <div style={{ color: '#F7EEDD', fontFamily: "'Fraunces', serif", fontWeight: 700 }}>
                              {item.name}
                            </div>
                            <div style={{ color: '#C9B7A2', fontFamily: "'Work Sans', sans-serif" }}>
                              Qty: {item.quantity}
                            </div>
                          </div>
                          <div className="cart-item-actions">
                            <span style={{ color: '#D4A83D', fontFamily: "'Fraunces', serif" }}>
                              ₹{(Number(item.price.replace(/[^0-9]/g, '')) * item.quantity).toLocaleString('en-IN')}
                            </span>
                            <button type="button" className="cart-remove-button" onClick={() => removeFromCart(item.name)}>
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                      <button
                        type="button"
                        className="checkout-button"
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '999px', background: '#D4A83D', color: '#1A0E08', fontWeight: 700 }}
                        onClick={() => setCheckoutStep(1)}
                      >
                        Continue
                      </button>
                    </div>
                  </>
                )}
              </>
            ) : (
              <>
                <div className="order-steps mb-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '1rem' }}>
                  {[
                    { step: 1, title: 'Address' },
                    { step: 2, title: 'Payment' },
                    { step: 3, title: 'Confirm order' },
                  ].map((item) => {
                    const active = checkoutStep >= item.step
                    return (
                      <div key={item.step} style={{ background: active ? '#D4A83D' : '#2D1F16', borderRadius: 12, padding: '1rem', textAlign: 'center', color: active ? '#1A0E08' : '#F7EEDD' }}>
                        <div style={{ width: 36, height: 36, borderRadius: '999px', background: active ? '#1A0E08' : '#4A392C', color: active ? '#D4A83D' : '#F7EEDD', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
                          {item.step}
                        </div>
                        <div style={{ fontFamily: "'Fraunces', serif", fontSize: 16 }}>{item.title}</div>
                      </div>
                    )
                  })}
                </div>
                <div style={{ background: '#2D1F16', padding: '1.5rem', borderRadius: 16 }}>
                  {checkoutStep === 1 && (
                    <div>
                      <div style={{ color: '#F7EEDD', fontFamily: "'Fraunces', serif", fontSize: 20, marginBottom: '1rem' }}>Fill delivery details</div>
                      <div style={{ display: 'grid', gap: '1rem' }}>
                        <input
                          type="text"
                          placeholder="Name"
                          value={shippingDetails.name}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, name: e.target.value })}
                          style={{ width: '100%', padding: '0.85rem', borderRadius: 10, border: '1px solid #4A392C', background: '#1A0E08', color: '#F7EEDD' }}
                        />
                        <input
                          type="tel"
                          placeholder="Phone"
                          value={shippingDetails.phone}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, phone: e.target.value })}
                          style={{ width: '100%', padding: '0.85rem', borderRadius: 10, border: '1px solid #4A392C', background: '#1A0E08', color: '#F7EEDD' }}
                        />
                        <input
                          type="text"
                          placeholder="Street address"
                          value={shippingDetails.street}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, street: e.target.value })}
                          style={{ width: '100%', padding: '0.85rem', borderRadius: 10, border: '1px solid #4A392C', background: '#1A0E08', color: '#F7EEDD' }}
                        />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                          <input
                            type="text"
                            placeholder="City"
                            value={shippingDetails.city}
                            onChange={(e) => setShippingDetails({ ...shippingDetails, city: e.target.value })}
                            style={{ width: '100%', padding: '0.85rem', borderRadius: 10, border: '1px solid #4A392C', background: '#1A0E08', color: '#F7EEDD' }}
                          />
                          <input
                            type="text"
                            placeholder="Pincode"
                            value={shippingDetails.pincode}
                            onChange={(e) => setShippingDetails({ ...shippingDetails, pincode: e.target.value })}
                            style={{ width: '100%', padding: '0.85rem', borderRadius: 10, border: '1px solid #4A392C', background: '#1A0E08', color: '#F7EEDD' }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  {checkoutStep === 2 && (
                    <div>
                      <div style={{ color: '#F7EEDD', fontFamily: "'Fraunces', serif", fontSize: 20, marginBottom: '1rem' }}>Choose payment</div>
                      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                        {['UPI', 'COD'].map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            style={{ flex: 1, padding: '0.85rem', borderRadius: 12, border: paymentMethod === method ? '1px solid #D4A83D' : '1px solid #4A392C', background: paymentMethod === method ? '#D4A83D' : '#2D1F16', color: paymentMethod === method ? '#1A0E08' : '#F7EEDD' }}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                      {paymentMethod === 'UPI' ? (
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ color: '#C9B7A2', marginBottom: '1rem' }}>Scan this UPI QR to pay ₹{cartTotal.toLocaleString('en-IN')}</div>
                          <img src={qrImage} alt="UPI QR" className="payment-qr-img" style={{ width: 220, margin: '0 auto', display: 'block' }} />
                          <div style={{ color: '#C9B7A2', marginTop: '0.75rem' }}>ibaco@upi</div>
                        </div>
                      ) : (
                        <div style={{ color: '#C9B7A2' }}>Cash on delivery selected. Pay when the order arrives.</div>
                      )}
                    </div>
                  )}
                  {checkoutStep === 3 && (
                    <div>
                      <div style={{ color: '#F7EEDD', fontFamily: "'Fraunces', serif", fontSize: 20, marginBottom: '1rem' }}>Confirm your order</div>
                      <div style={{ color: '#C9B7A2', marginBottom: '1rem' }}>
                        Name: {shippingDetails.name || '-'}
                        <br />
                        Phone: {shippingDetails.phone || '-'}
                        <br />
                        Address: {shippingDetails.street || '-'}, {shippingDetails.city || '-'} - {shippingDetails.pincode || '-'}
                        <br />
                        Payment: {paymentMethod}
                      </div>
                      <div style={{ color: '#C9B7A2' }}>Total payable amount: ₹{cartTotal.toLocaleString('en-IN')}</div>
                    </div>
                  )}
                </div>
                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <button
                    type="button"
                    className="checkout-button"
                    style={{ flex: 1, padding: '0.85rem', borderRadius: '999px', background: '#2D1F16', color: '#F7EEDD', border: '1px solid #4A392C' }}
                    onClick={() => setCheckoutStep((step) => Math.max(step - 1, 1))}
                    disabled={checkoutStep === 1}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="checkout-button"
                    style={{ flex: 1, padding: '0.85rem', borderRadius: '999px', background: '#D4A83D', color: '#1A0E08', fontWeight: 700 }}
                    onClick={() => {
                      if (checkoutStep === 3) {
                        completeOrder()
                      } else {
                        setCheckoutStep((step) => Math.min(step + 1, 3))
                      }
                    }}
                  >
                    {checkoutStep === 3 ? 'Finish order' : 'Next'}
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      <DripDivider flip />

      <DripDivider flip />

      <footer id="visit" className="px-6 py-14" style={{ background: '#1A0E08' }}>
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <MapPin size={16} color="#D4A83D" />
              <span style={{ fontFamily: "'Fraunces', serif", color: '#F7EEDD' }}>Find us</span>
            </div>
            <p className="text-sm" style={{ color: '#8A7361', fontFamily: "'Work Sans', sans-serif" }}>
              Near the central atrium
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Clock size={16} color="#D4A83D" />
              <span style={{ fontFamily: "'Fraunces', serif", color: '#F7EEDD' }}>Hours</span>
            </div>
            <p className="text-sm" style={{ color: '#8A7361', fontFamily: "'Work Sans', sans-serif" }}>
              11:00 AM – 10:30 PM, all days
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Instagram size={16} color="#D4A83D" />
              <span style={{ fontFamily: "'Fraunces', serif", color: '#F7EEDD' }}>Follow along</span>
            </div>
            <p className="text-sm" style={{ color: '#8A7361', fontFamily: "'Work Sans', sans-serif" }}>
              @ibaco.scoops
            </p>
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-10 pt-6 flex items-center justify-center gap-1 text-xs" style={{ borderTop: '1px solid #2E1A10', color: '#5E4A3A' }}>
          <Star size={12} color="#D4A83D" fill="#D4A83D" />
          Ibaco · part of the mall directory
        </div>
      </footer>
    </div>
  )
}
