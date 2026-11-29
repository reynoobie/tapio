import {Mail,Phone} from 'lucide-react'

export default function ContactOptions({email,phone,phoneLabel,onChoose}){
  const address=typeof email==='string'?email.replace(/[\r\n]/g,'').trim():''
  const number=typeof phone==='string'?phone.replace(/[^+\d]/g,''):''
  const canCall=/^\+?\d{7,15}$/.test(number)
  return <div className="contact-options">
    {canCall&&<a href={'tel:'+number} onClick={onChoose}><Phone size={21} aria-hidden="true"/><span><strong>Call</strong><small>{phoneLabel||phone}</small></span></a>}
    {address&&<a href={'mailto:'+encodeURIComponent(address)} onClick={onChoose}><Mail size={21} aria-hidden="true"/><span><strong>Email</strong><small>{address}</small></span></a>}
    {!canCall&&!address&&<p>No public phone number or email is available.</p>}
  </div>
}
