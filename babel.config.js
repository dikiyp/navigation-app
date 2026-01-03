module.exports = {
    presets: ['module:@react-native/babel-preset'],
    plugins: [
        [
            "module-resolver",
            {
                root: ["./src", "./app"],
                alias: {
                    "@components": "./src/components",
                    "@constants": "./src/constants",
                    "@hooks": "./src/hooks",
                    "@design": "./src/design",
                    "@assets": "./assets",
                    "@app": "./app"
                },
            },
        ],
        [
            'react-native-unistyles/plugin',
            {
                root: './src'
            },
        ],
        'react-native-reanimated/plugin'
    ],
};