import { ChakraProvider, defineConfig, defaultConfig, createSystem } from '@chakra-ui/react'

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        
      }
    }
  }
})

const system = createSystem(defaultConfig, config)

export const AppProvider = ({ children }: { children: React.ReactNode }) => {  
  return (
    <ChakraProvider value={system}>
      {children}
    </ChakraProvider>
  )
}
