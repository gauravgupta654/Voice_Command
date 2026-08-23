# ShopVibe 🛒✨ - Voice-Enabled E-Commerce Platform

Welcome to **ShopVibe** ! A modern, highly responsive, premium e-commerce application built with React and powered by an intelligent Voice Assistant. This project transforms the traditional shopping experience into a completely hands-free and immersive journey.

---

## 🎙️ Core Feature: Intelligent Voice Navigation & Commands

The crown jewel of this platform is the entirely custom-built intelligent Voice Assistant, accessible via the glowing microphone button in the global navigation bar. 

Users can seamlessly navigate, manage their accounts, and even purchase items—all by simply speaking. The voice system leverages fuzzy-matching NLP techniques to instantly understand natural speech and categorize it into actionable marketplace events. 

### Supported Voice Commands
- **Product Shopping:**
  - *"Add Basmati Rice to cart"* (or just simply *"Basmati Rice"*, it's smart enough to know!)
  - *"Increase quantity"* / *"Decrease quantity"*
  - *"Like this item"* / *"Add to wishlist"*
- **Cart Management:**
  - *"Go to cart"*, *"Open Cart"* — Instantly slides open the cart drawer.
  - *"Clear cart"* 
  - *"Checkout"*, *"Proceed to pay"* — Directly processes the order.
- **Account & Profile Routing:**
  - *"Open my account"*, *"Profile"*
  - *"Show my orders"*
  - *"Show my wishlist"*
  - *"Log out"*
- **Global Navigation:**
  - *"Go home"* / *"Go to shop"*
  - *"Scroll down"* / *"Scroll up"* / *"Go back"*

---

## 🚀 Key Technical Features

1. **Fully Event-Driven Voice Architecture** 
   - No spaghetti state pass-downs. The `useVoiceCommand.js` hook securely dispatches global `CustomEvent`s (e.g. `voicectrl:cart_checkout`, `voicectrl:profile`) seamlessly caught by relevant layout components.
2. **Supabase Integration** 
   - Production-ready data handling featuring dynamic remote product fetching, Google SSO Authentication, row-level secure orders, and persistent user profiles.
3. **Advanced Client-Side Caching & Fuzzy Match** 
   - Product catalog is pre-cached from Supabase locally on the client. Voice requests are sanitized and matched using aggressive string tokenization, allowing a user to just say *"sugar"* to add the exact *Organic Brown Sugar* product to their cart instantly.
4. **Stunning Mobile-First UI**
   - Implemented with pure vanilla CSS and CSS Custom Properties for immediate rendering.
   - Glassmorphism effects, gradient glows, shimmering skeletons, bounding pop-ups, and a fully mobile-responsive fluid layout across all devices (phones, tablets, and desktops).
5. **Real-Time Interactivity** 
   - Animated visual feedback hints.
   - Intelligent toast notifications providing instant, non-blocking visual feedback for speech-recognized commands.

---

## 📂 Tech Stack
* **Frontend Library**: React (Vite)
* **Styling**: Vanilla CSS3 (Custom Properties, Flexbox, CSS Grid)
* **Backend Platform**: Supabase
* **Authentication**: Supabase Auth (SSO / Magic Links)
* **Icons**: React Icons
* **Voice**: Web Speech API (Client-side Recognition & Synthesis)

---

## 🛠️ Quick Start

**1. Clone the repository:**
```bash
git clone https://github.com/gauravgupta654/Voice_Command.git
cd Voice_Command
```

**2. Install dependencies:**
```bash
npm install
```

**3. Run the development server:**
```bash
npm run dev
```

**Note:** Ensure that you allow Microphone permissions in your browser when prompted to experience the voice features! 

---
*Built to redefine e-commerce accessibility and speed.*
