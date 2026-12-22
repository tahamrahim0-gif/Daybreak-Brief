// Execute the workflow's own Code node with local fixtures and no delivery steps.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const workflow = require('./daybreak.json')
const samples = {
  'Islamabad weather': {current:{time:'2026-04-18T08:00',temperature_2m:22,
    apparent_temperature:23,relative_humidity_2m:54,wind_speed_10m:9}},
  'Tech headlines': {title:'How a tiny database fits an entire search engine in your browser',link:'https://news.ycombinator.com/'},
  'Daily quote':{quote:'Well done is better than well said.',author:'Benjamin Franklin'},
  'Outfit advice':{candidates:[{content:{parts:[{text:'A cotton shirt and chinos should feel comfortable this morning. Pack a light overshirt for the breeze on your way out.'}]}}]}
}
const compose = workflow.nodes.find(n=>n.name==='Compose briefing')
const render = new Function('$',compose.parameters.jsCode)
const run = () => render(name=>({first:()=>({json:samples[name]})}))[0].json
const result = run()
assert(result.html.includes('22°C') && result.html.includes('cotton shirt'))
samples['Tech headlines']={title:'<script>test</script>',link:'javascript:alert(1)'}
const checked=run().html
assert(checked.includes('&lt;script&gt;') && !checked.includes('javascript:'))
fs.writeFileSync('preview.html',result.html)
console.log('Open preview.html to see the sample email.')
