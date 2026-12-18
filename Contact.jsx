import React,{useState} from 'react'
import {Github,Linkedin,CodeXml,ArrowUpRight,ArrowUp,Copy,Check,Mail} from 'lucide-react'
import './contact.css'
const profiles=[
 [Github,'GitHub','ManuRaj05','https://github.com/ManuRaj05'],
 [Linkedin,'LinkedIn','Manu Raj U A','https://linkedin.com/in/manurajua'],
 [CodeXml,'LeetCode','ManuRaj05','https://leetcode.com/u/ManuRaj05/']
]
export default function Contact({email,number}){
 const [status,set]=useState('')
 async function copy(){
  try{await navigator.clipboard.writeText(email);set('Email copied')}
  catch{set('Select the email address to copy it manually.')}
  setTimeout(()=>set(''),3500)
 }
 return <section id="Contact">
 <small>0{number} / Contact</small>
 <div className="reach">
 <div className="intro-contact">
 <div className="availability"><i/> Open to work</div>
 <h2>Let’s connect<span>.</span></h2>
 <p>I’m looking for my first full-time role in DevOps or cloud engineering. Have an opening or a question about a project?</p>
 <div className="mailrow"><a href={'mailto:'+email}><Mail size={19}/>{email}</a>
 <button onClick={copy} aria-label="Copy email address" title="Copy email address">{status==='Email copied'?<Check size={19}/>:<Copy size={19}/>}</button></div>
 <div role="status">{status}</div>
 </div>
 <div className="profile-links">{profiles.map(([Icon,label,user,url])=><a key={label} href={url} target="_blank" rel="noopener noreferrer">
 <span><Icon size={24}/></span><div>{label}<em>{user}</em></div><ArrowUpRight size={20}/></a>)}</div>
 </div>
 <footer><b>Manu Raj U A</b><a href="#home">Back to top <ArrowUp size={16}/></a></footer>
 </section>
}
