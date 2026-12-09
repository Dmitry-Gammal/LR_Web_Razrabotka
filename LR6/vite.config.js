export default {
    publicDir: false,
    server: {
        proxy: {
            "/stocks": "http://localhost:3000",
        },
    },
    build: {
        outDir: "./public",
        emptyOutDir: true,
    },
};
