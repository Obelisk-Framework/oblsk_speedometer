const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')

const sourcePath = path.join(__dirname, '../web/globalElements.js')

function loadGlobalElements(component) {
  const source = fs.readFileSync(sourcePath, 'utf8')
  const moduleSource = source
    .replace(/^import Speedometer from ['"]\.\/Speedometer\.vue['"]\s*$/m, 'const Speedometer = component')
    .replace(/^export default/m, 'return')
  assert.notEqual(moduleSource, source, 'expected to transform the component import and default export')
  return new Function('component', moduleSource)(component)
}

test('registers the speedometer hidden by default', () => {
  const component = { name: 'Speedometer' }
  const [speedometer] = loadGlobalElements(component)

  assert.equal(speedometer.name, 'speedometer')
  assert.equal(speedometer.component, component)
  assert.equal(speedometer.defaultVisible, false)
})
