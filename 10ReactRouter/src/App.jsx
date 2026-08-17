import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header/header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>  
      
      
    </>
  )
}

export default App

/* Routing in React means showing different components/pages based on the URL without reloading the whole website.

Example:

mywebsite.com/          → Home page
mywebsite.com/about     → About page
mywebsite.com/contact   → Contact page

In normal HTML, changing pages reloads the browser.

In React, React Router changes components dynamically → faster and smoother (Single Page Application).

The most common library is:

React Router

1. Install React Router

Open terminal:

npm install react-router-dom
2. Basic Folder Structure
src/
 ├── App.jsx
 ├── pages/
 │    ├── Home.jsx
 │    ├── About.jsx
 │    └── Contact.jsx
3. Create Pages
Home.jsx
function Home(){
    return <h1>Home Page</h1>
}

export default Home;
About.jsx
function About(){
    return <h1>About Page</h1>
}

export default About;
Contact.jsx
function Contact(){
    return <h1>Contact Page</h1>
}

export default Contact;
4. Configure Routing in App.jsx
import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
 return (
  <BrowserRouter>

   <Routes>

    <Route path="/" element={<Home />} />

    <Route path="/about" element={<About />} />

    <Route path="/contact" element={<Contact />} />

   </Routes>

  </BrowserRouter>
 );
}

export default App;
5. Add Navigation (Links)
import { Link } from "react-router-dom";

function Navbar() {
 return (
  <>
   <Link to="/">Home</Link>

   <Link to="/about">About</Link>

   <Link to="/contact">Contact</Link>
  </>
 );
}

export default Navbar;

Use:

<Navbar />

Now clicking links changes pages without refresh.

Important Things
BrowserRouter

Wraps the whole app and enables routing.

<BrowserRouter>

Think: Router ON

Routes

Container for all routes.

<Routes>

Think: check URL

Route

Maps URL → Component

<Route path="/about" element={<About />} />

Means:

/about → About component
Link

Used instead of <a>

Wrong:

<a href="/about">

Reloads page ❌

Correct:

<Link to="/about">

No reload ✅

Dynamic Routing (Very Important)

Example:

/users/1
/users/2
/users/3
<Route path="/user/:id" element={<User />} />

Get value:

import { useParams } from "react-router-dom";

function User(){
 const { id } = useParams();

 return <h1>User {id}</h1>;
}

URL:

/user/10

Output:

User 10
Flow
User clicks Link
        ↓
URL changes
        ↓
React Router checks Route
        ↓
Component renders */