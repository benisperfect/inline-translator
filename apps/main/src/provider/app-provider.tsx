import { ChakraProvider, defineConfig, defaultConfig, createSystem } from '@chakra-ui/react'

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: 'oklch(97% 0.014 254.604)' },
          100: { value: 'oklch(93.2% 0.032 255.585)' },
          200: { value: 'oklch(88.2% 0.059 254.128)' },
          300: { value: 'oklch(80.9% 0.105 251.813)' },
          400: { value: 'oklch(70.7% 0.165 254.624)' },
          500: { value: 'oklch(62.3% 0.214 259.815)' },
          600: { value: 'oklch(54.6% 0.245 262.881)' },
          700: { value: 'oklch(48.8% 0.243 264.376)' },
          800: { value: 'oklch(42.4% 0.199 265.638)' },
          900: { value: 'oklch(37.9% 0.146 265.522)' },
          950: { value: 'oklch(28.2% 0.091 267.935)' },
        },
      },
      fonts: {
        body: { value: 'var(--font-sans, sans-serif)' },
        heading: { value: 'var(--font-sans, sans-serif)' },
        mono: { value: 'var(--font-mono, monospace)' },
      },
    },
    semanticTokens: {
      colors: {
        brand: {
          contrast: {
            value: {
              _light: '{colors.white}',
              _dark: '{colors.white}',
            },
          },
          fg: {
            value: {
              _light: '{colors.brand.700}',
              _dark: '{colors.brand.300}',
            },
          },
          subtle: {
            value: {
              _light: '{colors.brand.100}',
              _dark: '{colors.brand.900}',
            },
          },
          muted: {
            value: {
              _light: '{colors.brand.200}',
              _dark: '{colors.brand.800}',
            },
          },
          emphasized: {
            value: {
              _light: '{colors.brand.300}',
              _dark: '{colors.brand.700}',
            },
          },
          solid: {
            value: {
              _light: '{colors.brand.600}',
              _dark: '{colors.brand.500}',
            },
          },
          focusRing: {
            value: {
              _light: '{colors.brand.400}',
              _dark: '{colors.brand.500}',
            },
          },
        },
        bg: {
          DEFAULT: {
            value: {
              _light: '{colors.white}',
              _dark: '{colors.gray.950}',
            },
          },
          muted: {
            value: {
              _light: '{colors.gray.50}',
              _dark: '{colors.gray.900}',
            },
          },
        },
        fg: {
          DEFAULT: {
            value: {
              _light: '{colors.gray.900}',
              _dark: '{colors.gray.100}',
            },
          },
          muted: {
            value: {
              _light: '{colors.gray.600}',
              _dark: '{colors.gray.400}',
            },
          },
        },
        border: {
          DEFAULT: {
            value: {
              _light: '{colors.gray.200}',
              _dark: '{colors.gray.700}',
            },
          },
        },
        primary: {
          solid: {
            value: {
              _light: '{colors.brand.600}',
              _dark: '{colors.brand.500}',
            },
          },
          contrast: {
            value: {
              _light: '{colors.white}',
              _dark: '{colors.white}',
            },
          },
          subtle: {
            value: {
              _light: '{colors.brand.50}',
              _dark: '{colors.brand.900}',
            },
          },
        },
      },
    },
    textStyles: {
      body: {
        value: {
          fontFamily: 'body',
        },
      },
      label: {
        value: {
          fontFamily: 'body',
        },
      },
    },
  },
});


const system = createSystem(defaultConfig, config)

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ChakraProvider value={system}>
      {children}
    </ChakraProvider>
  )
}
