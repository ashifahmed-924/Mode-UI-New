/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],

  theme: {
    extend: {
      colors: {
        // Base colors
        white: '#FFFFFF',
        black: '#000000',
        
        // Brand colors
        primary: '#582066',
        'primary-dark': '#5B1E7A',
        
        // Neutral grays (keeping existing names for compatibility)
        black50: '#121417',
        'dark-gray': '#1f1f1f',
        darkgray: '#363C46',
        lightgray2: '#5A6475',
        lightgray: '#F1F1F2',
        lightash: '#EEEFEF',
        
        // Border colors
        bordergray: '#E6E7E9',
        borderb: '#E6E7E9',
        'border-light': '#E5E7EB',
        
        // Semantic text colors
        'text-primary': '#121417',
        'text-secondary': '#5A6475',
        'text-tertiary': '#6B7280',
        'text-muted': '#4B5563',
        
        // Semantic background colors
        'bg-light': '#F1F1F2',
        'bg-purple-light': '#F4ECF8',
        'bg-purple-lighter': '#FAF7FF',
      },

      fontFamily: {
        inter: ["Inter", "sans-serif"],
        manrope: ["Manrope", "sans-serif"],
      },

      fontSize: {
        // Heading scale
        h1: ["62px", { lineHeight: "80px" }],
        h2: ["48px", { lineHeight: "64px" }],
        h3: ["36px", { lineHeight: "48px" }],
        h4: ["30px", { lineHeight: "40px" }],
        h5: ["20px", { lineHeight: "28px" }],
        h6: ["16px", { lineHeight: "24px" }],
        
        // Body scale
        body: ["16px", { lineHeight: "24px" }],
        'body-sm': ["14px", { lineHeight: "20px" }],
        'body-xs': ["12px", { lineHeight: "16px" }],
        'body-xxs': ["10px", { lineHeight: "14px" }],
        
        // Badge/Caption scale
        badge: ["12px", { lineHeight: "16px" }],
        'badge-sm': ["8px", { lineHeight: "8px" }],
      },

      fontWeight: {
        thin: 100,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
      },

      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        '2xl': "24px",
        pill: "999px",
      },

      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '16': '64px',
      },

      screens: {
        xs: "475px",
        sm: "640px",
        // Adjusted breakpoints for better rotation handling:
        // - Mobile landscape (667px+) should show tablet view → md: at 667px
        // - Tablet landscape (1024px+) should show desktop view → lg: at 1024px
        // This ensures: mobile portrait → rotate → tablet view, tablet portrait → rotate → desktop view
        md: "667px", // Mobile landscape triggers tablet view
        lg: "1024px", // Tablet landscape triggers desktop view
        xl: "1280px",
        "2xl": "1536px",
        // Orientation-specific breakpoints for fine-tuned control
        'landscape': {'raw': '(orientation: landscape)'},
        'portrait': {'raw': '(orientation: portrait)'},
      },

      container: {
        center: true,
        padding: "1rem",
        screens: {
          lg: "1024px",
          xl: "1280px",
          "2xl": "1440px",
        },
      },
    },
  },

  plugins: [],
};
