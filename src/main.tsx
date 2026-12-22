
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from '@/components/ui/provider'
import { Toaster } from '@/components/ui/toaster'
import Router from '@/routes/Router'
import { AuthProvider } from '@/contexts/AuthContext'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Provider>
            <AuthProvider>
                <Router />
            </AuthProvider>
            <Toaster />
        </Provider>
    </StrictMode>
)
