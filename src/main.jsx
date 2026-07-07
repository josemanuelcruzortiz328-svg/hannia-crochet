import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'

// Foundation styles BEFORE components so component CSS can override base.
import 'lenis/dist/lenis.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/pages.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <App />
  </HashRouter>
)
