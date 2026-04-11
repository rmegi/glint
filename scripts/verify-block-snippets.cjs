const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const ts = require('typescript')

const projectRoot = path.resolve(__dirname, '..')
const blocksPath = path.join(projectRoot, 'src', 'data', 'blocks.tsx')

const transpile = (source, fileName) =>
  ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      jsx: ts.JsxEmit.React,
    },
    fileName,
  }).outputText

const getUiBlocks = () => {
  const source = fs.readFileSync(blocksPath, 'utf8')
  const previewsImportMatch = source.match(
    /import\s+\{([\s\S]*?)\}\s+from\s+['"]\.\.\/components\/blocks\/previews['"]/,
  )
  const previewNames = previewsImportMatch
    ? previewsImportMatch[1]
        .split(',')
        .map((name) => name.trim())
        .filter((name) => name.length > 0)
    : []

  const withoutImports = source
    .replace(/import\s+type\s+\{[^}]+\}\s+from\s+['"]react['"]\s*\n?/g, '')
    .replace(
      /import\s+\{[\s\S]*?\}\s+from\s+['"]\.\.\/components\/blocks\/previews['"]\s*\n?/g,
      '',
    )

  const compiled = transpile(withoutImports, 'blocks.runtime.tsx')
  const module = { exports: {} }
  const sandbox = {
    module,
    exports: module.exports,
    require,
    console,
  }

  for (const previewName of previewNames) {
    sandbox[previewName] = () => null
  }

  vm.runInNewContext(compiled, sandbox, { filename: 'blocks.runtime.js' })

  return module.exports.uiBlocks
}

const compileAndRenderSnippet = (code, componentName) => {
  const runtimeSource = `
const React = require('react')
const ReactDOMServer = require('react-dom/server')
${code}
module.exports.render = (themeClass) => {
  return ReactDOMServer.renderToStaticMarkup(
    React.createElement('div', { className: themeClass }, React.createElement(${componentName}))
  )
}
`

  const compiled = transpile(runtimeSource, `${componentName}.snippet.tsx`)
  const module = { exports: {} }
  const sandbox = {
    module,
    exports: module.exports,
    require,
  }

  vm.runInNewContext(compiled, sandbox, { filename: `${componentName}.snippet.js` })

  const lightMarkup = module.exports.render('')
  const darkMarkup = module.exports.render('dark')

  if (!lightMarkup || !darkMarkup) {
    throw new Error('Rendered markup is empty in light or dark mode')
  }
}

const run = () => {
  const uiBlocks = getUiBlocks()
  const failures = []

  for (const block of uiBlocks) {
    const componentMatch = block.code.match(/const\s+([A-Za-z0-9_]+)\s*=\s*\(\)\s*=>/)
    if (!componentMatch) {
      failures.push(`[${block.id}] Missing arrow function component declaration in code snippet`)
      continue
    }

    const componentName = componentMatch[1]

    if (!block.code.includes('dark:')) {
      failures.push(`[${block.id}] Missing dark mode classes (expected at least one "dark:" utility)`)
      continue
    }

    try {
      compileAndRenderSnippet(block.code, componentName)
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      failures.push(`[${block.id}] Snippet failed standalone render: ${message}`)
    }
  }

  if (failures.length > 0) {
    console.error('Block snippet verification failed:')
    for (const failure of failures) {
      console.error(`- ${failure}`)
    }
    process.exit(1)
  }

  console.log(`Verified ${uiBlocks.length} block snippets: standalone render + light/dark checks passed.`)
}

run()
