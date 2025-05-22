module.exports = {
    globDirectory: 'public/',
    globPatterns: [
        '**/*.{html,js,css,png,jpg,jpeg,svg,ico}'
    ],
    swDest: 'public/sw.js',
    runtimeCaching: [
        {
            urlPattern: new RegExp('^https://stat1.dclm.org/'),
            handler: 'StaleWhileRevalidate',
            options: {
                cacheName: 'radio-stream'
            }
        }
    ]
};
