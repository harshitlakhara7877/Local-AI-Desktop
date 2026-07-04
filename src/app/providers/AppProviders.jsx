import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'

export function AppProviders({ children }) {
  return (
    <BrowserRouter>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: 'bg-surface border border-border text-foreground',
        }}
      />
    </BrowserRouter>
  )
}
