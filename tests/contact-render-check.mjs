import {createServer} from 'vite'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import assert from 'node:assert/strict'
const server=await createServer({server:{middlewareMode:true,hmr:false},appType:'custom'})
try{
 const {default:ContactOptions}=await server.ssrLoadModule('/src/components/ContactOptions.jsx')
 const render=props=>renderToStaticMarkup(createElement(ContactOptions,props))
 const both=render({email:'alex@example.com',phone:'+63 917 123 4567',phoneLabel:'+63 917 123 4567'})
 assert.ok(both.includes('href="tel:+639171234567"'))
 assert.ok(both.includes('href="mailto:alex%40example.com"'))
 assert.ok(both.includes('Call')&&both.includes('Email'))
 assert.ok(!both.includes('download')&&!both.includes('blob:'))
 const phoneOnly=render({phone:'09171234567'})
 assert.ok(phoneOnly.includes('tel:09171234567')&&!phoneOnly.includes('mailto:'))
 const emailOnly=render({email:'alex@example.com'})
 assert.ok(emailOnly.includes('mailto:')&&!emailOnly.includes('tel:'))
 assert.ok(render({}).includes('No public phone number or email is available.'))
 assert.ok(!render({phone:'invalid'}).includes('href="tel:'))
 assert.ok(render({email:'alex@example.com?subject=Injected'}).includes('href="mailto:alex%40example.com%3Fsubject%3DInjected"'))
 console.log('PASS: Contact choices use native dialer/email links, support missing details, and never download files')
}finally{await server.close()}
