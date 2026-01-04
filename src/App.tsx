import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { PaymentPage } from '@/PaymentPage'

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="payment-page-theme">
      <PaymentPage />
      <Toaster position="bottom-center" />
    </ThemeProvider>
  )
}

export default App
