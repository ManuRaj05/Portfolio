import Intro from './Intro'
import Portrait from './Portrait'
import Contact from './Contact'
import Credentials,{CertificateLink} from './Credentials'
import {BriefcaseBusiness,GraduationCap} from 'lucide-react'
import hashed from './hashed.svg?inline'
import college from './kct.png?inline'
import './journey.css'
import Skills from './Skills'
import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowUpRight,ArrowDown,Download,Github,Linkedin,CodeXml,Menu} from 'lucide-react'
import projects from './projects.json'
import bots from './bots.json'
import profile from './profile.json'
import './style.css'

const nav=['About','Projects',...(bots.length?['Bots']:[]),'Skills','Journey','Contact']
const email='manuraj2402@gmail.com'
function Social(){
 return <div className="flex items-center gap-5">
 <a aria-label="GitHub" href="https://github.com/ManuRaj05"><Github/></a>
 <a aria-label="LinkedIn" href="https://linkedin.com/in/manurajua"><Linkedin/></a>
 <a href="https://leetcode.com/u/ManuRaj05/"><CodeXml/> LeetCode</a></div>
}

import ProjectCard from "./ProjectCard"
function Cards({items}){
 return <div className="grid md:grid-cols-2 gap-5">{items.map(p=><article key={p.name} className="md:col-span-2">
 <ProjectCard p={p}/>{p.demo&&<a href={p.demo}>Demo <ArrowUpRight/></a>}
 </article>)}</div>
}
function App(){
 const [active,setActive]=useState('')
 useEffect(()=>{
  const sections=nav.map(id=>document.getElementById(id))
  const update=()=>{
   const last=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3
   setActive(last?'Contact':sections.filter(el=>el.getBoundingClientRect().top<=120).at(-1)?.id||'')
  }
  update()
  window.addEventListener('scroll',update,{passive:true})
  window.addEventListener('resize',update)
  return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
 },[])
 const [open,toggle]=useState(false)
 useEffect(()=>{
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target)}}))
 document.querySelectorAll('section,article').forEach(el=>observer.observe(el))
 return ()=>observer.disconnect()
 },[])
 return <><header><div className="wrap flex items-center justify-between">
 <a className="logo" href="#home" onClick={()=>toggle(false)}>MR.</a>
 <nav className={open?'open':''}>{nav.map(n=><a key={n} aria-current={active===n?'location':undefined} href={'#'+n} onClick={()=>toggle(false)}>{n}</a>)}</nav>
 <a className="resume" href="./Manu_Raj_DevOps_Resume.pdf" download><Download size={17}/> Resume</a>
 <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>toggle(!open)}><Menu/></button>
 </div></header>
 <main id="home" className="wrap">
 <div className="hero"><div><small>● Open to work</small><h1>Manu Raj U A<span>.</span></h1>
 <strong>DevOps & Cloud</strong>
 <p>I build and automate cloud infrastructure, CI/CD pipelines and containerized applications using AWS, Azure, Docker, Kubernetes and Terraform.</p>
 <div className="flex flex-wrap items-center gap-7"><a className="cta" href="#Projects">View projects <ArrowDown size={19}/></a><Social/></div></div><div className="portrait"><Portrait/></div></div>
 <section id="About"><small>01 / About me</small><h2>From code to deployment</h2>
 <p>I’m Manu Raj, an Information Technology graduate from Kumaraguru College of Technology with a strong interest in DevOps, cloud infrastructure and automation.</p>
 <p>Through my projects, I’ve built CI/CD pipelines, provisioned cloud infrastructure using Terraform, automated deployments with Ansible and implemented Kubernetes-based GitOps workflows using Helm and Argo CD.</p>
 <p>My SDET internship at HashedIn by Deloitte introduced me to software testing and automation, complementing my interest in reliable software delivery.</p>
 <p>I enjoy troubleshooting deployment issues, understanding how systems work and finding ways to make infrastructure and deployments more reliable and repeatable.</p></section>
 <section id="Projects"><small>02 / Selected work</small><h2>Projects</h2><Cards items={projects}/></section>
 {bots.length>0&&<section id="Bots"><small>03 / Bots</small><h2>Bots & automation</h2><Cards items={bots}/></section>}
  <section id="Skills"><small>{bots.length?'04':'03'} / Toolbox</small><h2>Technical skills</h2><Skills groups={profile.skills}/></section>
 <section id="Journey"><small>{bots.length?'05':'04'} / Journey</small><h2>Education & internship</h2>
 <div className="career">
 <div className="career-entry"><span className="career-pin"><GraduationCap/></span>
 <article><div><small>2022–2026 · Coimbatore</small><h3>B.Tech in Information Technology</h3>
 <b>Kumaraguru College of Technology</b><p>CGPA 7.7</p></div>
 <img src={college} alt="Kumaraguru College of Technology"/></article></div>
 <div className="career-entry"><span className="career-pin"><BriefcaseBusiness/></span>
 <article><div><small>May – July 2026 · Bengaluru</small><h3>SDET Intern</h3>
 <b>HashedIn by Deloitte</b>
 <p>I trained in manual testing and test execution. I practised browser automation with Selenium and Java, Playwright with Python, and API testing with REST Assured.</p><CertificateLink id="hashedin" title="HashedIn internship"/></div>
 <img src={hashed} alt="HashedIn by Deloitte"/></article></div>

 </div>
  <Credentials names={profile.certifications}/></section>
 <Contact email={email} number={bots.length?6:5}/>
 </main></>
}
createRoot(document.getElementById('root')).render(<><App/><Intro/></>)
