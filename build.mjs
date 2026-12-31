import {build} from 'vite'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('.',import.meta.url))
await build({root,configFile:false,publicDir:false,build:{
  outDir:'dist',target:'es2022',minify:true,
  lib:{entry:'src/main.js',name:'Fluid',formats:['iife','es'],fileName:format=>format==='es'?'fluid.mjs':'fluid.js'}
}})

import {readFile,writeFile} from 'node:fs/promises'
const md=await readFile(root+'README.md','utf8')
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
let code=false
const html=md.split('\n').map(line=>{
  if(line.startsWith('~~~')){
    code=!code
    return code?'<pre><code>':'</code></pre>'
  }
  const s=escape(line)
  if(code)return s
  if(!s)return ''
  if(s.startsWith('## '))return '<h2>'+s.slice(3)+'</h2>'
  if(s.startsWith('# '))return '<h1>'+s.slice(2)+'</h1>'
  return '<p>'+s.replace(/^- /,'• ')+'</p>'
}).join('\n')
await writeFile(root+'guia.html','<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Fluid UI · Guia</title><style>body{max-width:800px;margin:auto;padding:38px 6% 80px;font:16px/1.65 system-ui;color:#152b4d;background:#f3f8ff}h1{font-size:48px;letter-spacing:-2px;margin:28px 0 0}h2{letter-spacing:-.75px;margin:48px 0 8px;line-height:1.2}a{color:#175ee3;text-decoration:none;font-weight:650}pre{overflow:auto;padding:14px 22px;border-radius:18px;background:#112344;color:#d6f4ff;line-height:1.55;font-size:14px}p{overflow-wrap:anywhere}</style><a href="index.html">← Laboratório</a> · <a href="dist/fluid.js" download>Baixar fluid.js</a>'+html+'</html>')
