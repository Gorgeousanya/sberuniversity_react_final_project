## Запуск проекта локально:

- `npm i` - установка зависимостей
- `npm run start` - запуск проекта

## Что было сделано:

- вынесены ui компоненты в папку '/src/shared'
- использованы useMemo, memo и useCallback
- реализован компонент [Modal](./modal.png) с помощью createPortal и обработкой ESC/clickoverlay, который отображается при регистрации и авторизации 
- реализован компонент AddCommentForm в котором есть useActionState
- сформирован сборщик проекта на vite 
- составлен отчет по сравнению показателей webpack и vite

## webpack 

asset static/scripts/main.3e1893c0342a26d58b2f.js 656 KiB [emitted] [immutable] [minimized] [big] (name: main) 1 related asset
asset static/styles/main.6f52c4998a1405d5c42a.css 51.4 KiB [emitted] [immutable] (name: main)
asset index.html 434 bytes [emitted]
Entrypoint main [big] 707 KiB = static/styles/main.6f52c4998a1405d5c42a.css 51.4 KiB static/scripts/main.3e1893c0342a26d58b2f.js 656 KiB
orphan modules 3.3 MiB (javascript) 19.2 KiB (runtime) [orphan] 1240 modules
runtime modules 2.06 KiB 5 modules
cacheable modules 2.19 MiB (javascript) 51.4 KiB (css/mini-extract)
  javascript modules 2.19 MiB 95 modules
  css modules 51.4 KiB
    modules by path ./src/shared/ 13.1 KiB 9 modules
    modules by path ./src/widgets/ 7.51 KiB 5 modules
    modules by path ./src/pages/ 13.9 KiB
      css ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[4].use[1]!./node_modules/postcss-loader/dist/cjs.js!./src/pages/ProductPage/ui/ProductPage.module.css 7.32 KiB [built] [code generated]
      + 3 modules
    modules by path ./src/app/ 3.37 KiB
      css ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[4].use[1]!./node_modules/postcss-loader/dist/cjs.js!./src/app/styles/normalize.css 2.58 KiB [built] [code generated]
      css ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[4].use[1]!./node_modules/postcss-loader/dist/cjs.js!./src/app/styles/index.css 814 bytes [built] [code generated]
    css ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[4].use[1]!./node_modules/postcss-loader/dist/cjs.js!./node_modules/react-toastify/dist/ReactToastify.css 13.6 KiB [built] [code generated]

WARNING in asset size limit: The following asset(s) exceed the recommended size limit (244 KiB).
This can impact web performance.
Assets: 
  static/scripts/main.3e1893c0342a26d58b2f.js (656 KiB)

WARNING in entrypoint size limit: The following entrypoint(s) combined asset size exceeds the recommended limit (244 KiB). This can impact web performance.
Entrypoints:
  main (707 KiB)
      static/styles/main.6f52c4998a1405d5c42a.css
      static/scripts/main.3e1893c0342a26d58b2f.js


WARNING in webpack performance recommendations: 
You can limit the size of your bundles by using import() or require.ensure to lazy load some parts of your application.
For more info visit https://webpack.js.org/guides/code-splitting/

webpack 5.103.0 compiled with 3 warnings in 22836 ms

## profiler webpack 
[](./profilerWebpack.png)
