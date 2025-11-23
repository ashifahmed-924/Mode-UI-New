/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",              // Tailwind scans your main HTML
    "./src/**/*.{js,jsx}",       // Tailwind scans all React files
  ],

  theme: {
    extend: {

      /* ---------------------------------------------------
         CUSTOM BRAND COLORS  
         - This overrides Tailwind's default palette 
         - You can use: bg-500, text-700, border-200 etc.
      --------------------------------------------------- */
      colors: {
        white: '#FFFFFF',
        black50 : '#121417',
        Lightgray : '#F1F1F2',
        Darkgray : '#363C46',
        Bordergray : '#E6E7E9',
        Lightgray2 : '#5A6475',
        borderb : '#E6E7E9'
        
      },

      fontFamily: {
        inter: ["Inter", "sans-serif"], // group font family
        manrope: ["Manrope", "sans-serif"],
      },

      spacing: {
        '1': '4px',    // extra small
        '2': '8px',    // small
        '3': '12px',   // medium
        '4': '16px',   // standard
        '5': '20px',   // medium-large
        '6': '24px',   // large
        '8': '32px',   // extra-large
        '10': '40px',  // XXL
        '12': '48px',
        '16': '64px',
      },
   

      /* ---------------------------------------------------
         RESPONSIVE BREAKPOINTS  
         - xs is manually added  
         - Use: xs:, sm:, md:, lg:, xl:
      --------------------------------------------------- */
      screens: {
        xs: "475px",   // Extra small devices
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },

      /* ---------------------------------------------------
         CUSTOM FONT SIZES  
         - Clean typography scale  
         - Use: text-display-xl, text-heading-lg, text-body-md
      --------------------------------------------------- */
      fontSize: {
        "display-2xl": ["4.5rem", { lineHeight: "1" }],    
        "display-xl": ["3.75rem", { lineHeight: "1.1" }],
        "display-lg": ["3rem", { lineHeight: "1.1" }],

        "heading-xl": ["2.25rem", { lineHeight: "1.2" }],
        "heading-lg": ["1.875rem", { lineHeight: "1.25" }],

        "body-lg": ["1rem", { lineHeight: "1.6" }],
        "body-md": ["0.875rem", { lineHeight: "1.6" }],
        "body-sm": ["0.75rem", { lineHeight: "1.6" }],
      },

      /* ---------------------------------------------------
         CUSTOM BORDER RADII  
         - Use: rounded-md, rounded-lg, rounded-pill
      --------------------------------------------------- */
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        pill: "999px",   // Fully rounded pill
      },

      /* ---------------------------------------------------
         CONTAINER DEFAULT SETTINGS  
         - center container  
         - padding + max widths
      --------------------------------------------------- */
      container: {
        center: true,      // Centers site automatically
        padding: "1rem",   // Default inner padding
        screens: {
          lg: "1024px",
          xl: "1280px",
          "2xl": "1440px",
        },
      },

      fontWeight: {
        sms: 100,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
      },

      fontSize: {
        h1: ["62px", "80px"],  // example H700/62/SemiBold
        h2: ["48px", "64px"],  // H600
        h3: ["36px", "48px"],  // H500
        h4: ["30px", "40px"],  // H400
        h5: ["20px", "28px"],  // H300
        h6: ["16px", "24px"],  // H200
        body: ["16px", "24px"],// default body
        badge1: ["14px", "20px"], // for captions, badges
        badge: ["12px", "16px"],    // small badges
        b1: ["8px", "8px"],
      },
      
    },
  },

  plugins: [],
};
