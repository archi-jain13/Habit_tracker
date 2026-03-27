export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}",
    ],
    theme: {
        extend: {
            colors: {
                dark: {
                    900: '#0b1220',
                    800: '#111a2e',
                    700: '#18233d',
                },
                accent: {
                    blue: '#5ea8ff',
                    teal: '#7dffce',
                    yellow: '#ffd166',
                    green: '#3ddc97',
                },
            },
        },
    },
    plugins: [],
}
