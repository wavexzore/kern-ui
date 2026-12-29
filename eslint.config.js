import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['**/dist/**', '**/test-results/**', '**/playwright-report/**', 'docs/src/guide/demos.generated.ts', '**/node_modules/**', '**/.gitnexus/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { files: ['scripts/**/*.mjs', 'packages/*/scripts/**/*.mjs', 'docs/scripts/**/*.mjs', 'docs/e2e/**/*.ts'], languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  { files: ['**/*.{ts,tsx}'], languageOptions: { globals: { ...globals.browser, ...globals.node } }, plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh }, rules: { ...reactHooks.configs.recommended.rules, 'react-refresh/only-export-components': 'off', '@typescript-eslint/no-explicit-any': 'off', '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }] } },
  // overlay 内核向外暴露的是命令式控制器：读取落在回调里，规则的渲染期误报集中在这里
  {
    files: ['packages/kern-ui/src/lib/overlay/**/*.{ts,tsx}', 'packages/kern-ui/src/components/{tooltip,popover,dropdown,popconfirm,modal,combo-box,multi-combo-box,async-combo-box,date-field,row-action-menu,tree-select,cascader,time-picker,date-time-picker,drawer}.tsx', 'packages/kern-ui/src/hosts.tsx'],
    rules: { 'react-hooks/refs': 'off' },
  },
)
