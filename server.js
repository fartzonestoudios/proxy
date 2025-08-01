
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();
const PORT = 8080;

app.use('/proxy', createProxyMiddleware({
    target: '',
    changeOrigin: true,
    pathRewrite: {
        '^/proxy/': ''
    },
    router: req => req.url.replace('/proxy/', '')
}));

app.listen(PORT, () => {
    console.log(`Proxy server running at http://localhost:${PORT}`);
});
