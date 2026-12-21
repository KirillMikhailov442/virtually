import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import { App } from './App'
import { ChakraProvider, QueryProvider, ThemeProvider } from './providers'
import { registerServiceWorker } from './register-service-worker'
import './styles/global.scss'

const root = document.getElementById('root')

if (!root) {
  throw new Error('Missing root element')
}

createRoot(root).render(
  <StrictMode>
    <ThemeProvider>
      <ChakraProvider>
        <QueryProvider>
          <App />
        </QueryProvider>
      </ChakraProvider>
    </ThemeProvider>
  </StrictMode>,
)

registerServiceWorker()
