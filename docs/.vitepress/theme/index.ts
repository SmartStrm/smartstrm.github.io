import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import VitePressMermaid from '../plugins/vitepress-mermaid/index.vue'
import WebhookTester from './components/WebhookTester.vue'
import HomePage from './components/HomePage.vue'
import ThemeLayout from './Layout.vue'
import './styles.css'

export default {
  extends: DefaultTheme,
  Layout: ThemeLayout,
  enhanceApp({ app }) {
    app.component('vitepress-mermaid', VitePressMermaid)
    app.component('WebhookTester', WebhookTester)
    app.component('HomePage', HomePage)
  },
} satisfies Theme
