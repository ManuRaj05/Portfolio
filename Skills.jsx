import React from 'react'
import {CloudCog,Server,Container,ScrollText,Network,Terminal,Waypoints,CodeXml} from 'lucide-react'
import logos from './logos.json'
import './skills.css'

const brands={
 Git:'git-icon',GitHub:'github-icon','GitHub Actions':'github-actions',Docker:'docker-icon',
 'Docker Hub':'docker-icon','Kubernetes (K3s, kind)':'kubernetes','Microsoft Azure':'azure',
 AWS:'aws console',Terraform:'terraform-icon','Argo CD':'argo-icon',Linux:'linux-tux',
 'Bash Scripting':'bash-icon',MongoDB:'mongodb-icon'
}
const symbols={'cloud-init':CloudCog,'Node Exporter':Server,cAdvisor:Container,Loki:ScrollText,Alloy:Waypoints,SSH:Terminal,Networking:Network}

function Skill({name}){
 const src=logos[brands[name]||name.toLowerCase()]
 const Icon=symbols[name]||CodeXml
 const light=['GitHub','Helm','AWS','Ansible','Bash Scripting'].includes(name)
 return <li><span className={light?'light':''}>{src?<img src={src} alt=""/>:<Icon size={23} aria-hidden="true"/>}</span>{name}</li>
}
export default function Skills({groups}){
 return <div className="skill-board">{groups.map(group=>{
  const [title,list]=group.split(': ')
  const names=list.split(/, (?![^()]*\))/)
  return <article key={title}><h3>{title}</h3><ul>{names.map(name=><Skill key={name} name={name}/>)}</ul></article>
 })}</div>
}