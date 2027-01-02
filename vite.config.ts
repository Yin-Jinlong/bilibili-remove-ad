import {defineConfig} from 'vite'
import monkey from 'vite-plugin-monkey'

// https://vitejs.dev/config/
export default defineConfig({
    build: {
        minify: false,
        reportCompressedSize: false,
    },
    plugins: [
        monkey({
            entry: 'src/main.ts',
            userscript: {
                name: 'bilibili-remove-ad',
                author: 'Yin-Jinlong',
                description: 'B站移除广告',
                version: '2.4.1',
                homepage: 'https://github.com/Yin-Jinlong/bilibili-remove-ad',
                homepageURL: 'https://github.com/Yin-Jinlong/bilibili-remove-ad',
                namespace: 'npm/vite-plugin-monkey',
                match: ['https://www.bilibili.com','https://www.bilibili.com/index.html'],
                noframes: true,
                "run-at": 'document-end'
            },
        }),
    ],
})
