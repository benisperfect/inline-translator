import type { ReactNode } from 'react'
import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { AppProvider } from '@/provider/app-provider'
import { QueryClient } from '@tanstack/react-query'

interface RootRouteContext {
  queryClient: QueryClient,
}

export const Route = createRootRouteWithContext<RootRouteContext>()({
  
  shellComponent: RootDocument(),
})

function RootDocument() {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        <AppProvider>
          <Outlet />
        </AppProvider>
        <Scripts />
      </body>
    </html>
  )
}