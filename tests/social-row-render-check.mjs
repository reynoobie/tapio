import {createServer} from 'vite'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import assert from 'node:assert/strict'
import {profile} from '../src/data.js'
const server=await createServer({server:{middlewareMode:true,hmr:false},appType:'custom',plugins:[{
 name:'social-row-fixture',enforce:'pre',
 resolveId(source){if(source==='./store'||source==='../store')return '\0social-row-fixture'},
 load(id){if(id==='\0social-row-fixture')return `export const useStore=()=>({state:{account:{username:'alex',uid:'fixture'},session:null},update:()=>{},setNotice:()=>{}})`},
}]})
try{
 const {ProfileView}=await server.ssrLoadModule('/src/public-profile.jsx')
 const p={...profile('Personal'),sections:[{id:'social-one',type:'Social Links',hidden:false},{id:'social-two',type:'Social Links',hidden:false},{id:'contact',type:'Contact Information',hidden:false},{id:'about',type:'About',body:'Hello'}],links:[{platform:'TikTok',url:'https://www.tiktok.com/@alex'},{platform:'TikTok',url:'https://www.tiktok.com/@alex'},{platform:'Instagram',url:'https://www.instagram.com/alex'},{platform:'Custom',url:'invalid'}]}
 const render=value=>renderToStaticMarkup(createElement(ProfileView,{profile:value,mode:'Personal',publicView:true}))
 const html=render(p)
 assert.equal((html.match(/aria-label="Social links"/g)||[]).length,1)
 assert.equal((html.match(/href="https:\/\/www.tiktok.com\/@alex"/g)||[]).length,1)
 assert.ok(html.includes('aria-label="Instagram"'))
 assert.equal((html.match(/class="profile-social-section"/g)||[]).length,1)
 assert.ok(html.includes('Social Links</h3>'))
 assert.ok(html.includes('Hello'))
 assert.ok(!html.includes('profile-contact-section'))
 assert.ok(!html.includes('>Contact Information</'))
 assert.ok(html.includes('> Contact</button>'))
 assert.ok(!render({...p,sections:p.sections.map(section=>({...section,hidden:section.type==='Social Links'}))}).includes('aria-label="Social links"'))
 assert.ok(!render({...p,links:[]}).includes('aria-label="Social links"'))
 console.log('PASS: duplicate social sections render one original-style card and inline row; duplicate URLs, invalid links, hidden and empty rows stay out')
}finally{await server.close()}
