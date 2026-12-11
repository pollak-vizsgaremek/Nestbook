import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route} from "react-router";

import Test from './Test.jsx'
import {Header, Nav, Footer} from './Layout.jsx'
import { Sidebar } from './Layout.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Nav />
      <Test />
    <Footer />
  </StrictMode>,
)
