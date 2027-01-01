import vue from 'eslint-plugin-vue'

export default [
  ...vue.configs['flat/essential'],
  { rules: { 'vue/multi-word-component-names': 'off' } }
]
