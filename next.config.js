const {withContentCollections} = require('@content-collections/next')
module.exports = withContentCollections({
    // Bundle server dependencies so MUI and its Next adapter share one Emotion
    // instance; otherwise server-rendered class names don't match the client's.
    bundlePagesRouterDependencies: true,
    async redirects() {
        return [{source: '/maria/about', destination: '/about', permanent: true}]
    },
})
