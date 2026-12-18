import React from 'react'
import {CloudCog,ChartNoAxesCombined,Workflow,ArrowUpRight} from 'lucide-react'
const badge='./foundations.webp'
import './credentials.css'
const ids=['github-foundations','aws-technical','aws-economics','aws-devops']
export function CertificateLink({id,title}){
 const url='./certificates/'+id+'.pdf'
 return <div className="certificate-link"><a href={url} target="_blank" rel="noopener noreferrer" aria-label={'View certificate for '+title+' (PDF, new tab)'}>View certificate <ArrowUpRight size={16}/></a></div>
}
export default function Credentials({names}){
 return <div id="Credentials"><h3>Certifications & accreditations</h3><div className="awards">{names.map((name,i)=>{
 const Icon=[null,CloudCog,ChartNoAxesCombined,Workflow][i]
 return <article key={name}>
 {i===0?<img src={badge} alt="GitHub Foundations badge"/>:<div className="award-icon"><Icon size={30}/>AWS</div>}
 <div><small>{i===0?'Certification':'Course completion'} · 2025</small><h4>{name}</h4><CertificateLink id={ids[i]} title={name}/>
 {i===0&&<a href="https://www.credly.com/go/Eex5ZjBd">Verify on Credly <ArrowUpRight size={15}/></a>}</div></article>
 })}</div></div>
}