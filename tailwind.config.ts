import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blurRed: "#fc4d3e80",
        solidRed: "#fc4d3e",
      },
      animation: {
        fly: "fly 3s ease-in-out infinite",
        "letter-fly": "letterFly 3s ease-in-out infinite",
      },
      keyframes: {
        fly: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "25%": { transform: "translateY(-20px) rotate(-5deg)" },
          "50%": { transform: "translateY(-10px) rotate(0deg)" },
          "75%": { transform: "translateY(-30px) rotate(5deg)" },
        },
        letterFly: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "25%": { transform: "translateY(-15px) translateX(10px)" },
          "50%": { transform: "translateY(-5px) translateX(20px)" },
          "75%": { transform: "translateY(-25px) translateX(30px)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
