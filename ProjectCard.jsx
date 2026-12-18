import './cardflow.css'
import {todo,TodoMap,TodoNotes,TodoOverview} from './Todo'
import {Shield,Folder,FolderOpen,Terminal,Upload,Globe,Monitor,Files} from 'lucide-react'
import {nexora,DevOps,Application} from './Nexora'
import React,{useState,useEffect,useRef} from 'react'
import {ArrowUpRight,Play,Pause,X,ChevronLeft,ChevronRight} from 'lucide-react'
import {Activity,Server,Container} from 'lucide-react'
import logos from './logos.json'
import './project-card.css'
const stages=[
 ['Track changes in Git','One GitHub repository holds the frontend, backend, infrastructure code, Ansible playbooks, Jenkinsfile, monitoring configuration and documentation. Git commits track application and infrastructure changes. Each push to GitHub triggers Jenkins.'],
 ['Test and publish images','Jenkins installs frontend and backend dependencies and runs the test stage. It builds separate Docker images for the two services, tags both with the Jenkins build number and pushes them to Docker Hub.'],
 ['Provision Azure with Terraform','Terraform creates the resource group, networking, virtual machine, public IP address and network security rules.'],
 ['Find the current VM','Jenkins authenticates to Azure with a service principal, retrieves the VM’s current public IP and writes it to a temporary Ansible inventory. This keeps the deployment independent of a fixed address.'],
 ['Deploy the application','Ansible connects to the Azure VM, installs and configures Docker, creates the application network and pulls the versioned images from Docker Hub. It starts the backend and frontend containers and passes the backend API URL to the frontend.'],
 ['Collect host and container metrics','After the application starts, Jenkins invokes a separate monitoring playbook. Ansible installs the Python Docker SDK required by its Docker modules. It starts Node Exporter for VM metrics and cAdvisor for container metrics, then deploys Prometheus to scrape and store both sets of metrics.'],
 ['Provision Grafana dashboards','Ansible deploys Grafana and copies the Prometheus data source configuration, dashboard provider configuration and predefined dashboard JSON to the VM. Grafana loads the dashboard without manual setup on each deployment.']
]

const keys={'API Gateway':'fastapi',K3s:'kubernetes',kind:'kubernetes','Docker Compose':'docker-icon','Helm values':'helm','Order DB':'postgresql','Product API':'fastapi','GitHub Actions':'github-actions',GitHub:'github-icon',Git:'git-icon',Docker:'docker-icon','Docker Hub':'docker-icon','Argo CD':'argo-icon',Terraform:'terraform-icon','AWS EC2':'aws-ec2','Azure VM':'azure'}
function Mark({name}){
 const Icon={'dist/':Files,Staging:Folder,'Web root':FolderOpen,SSH:Terminal,SCP:Upload,'Security group':Shield,'HTTP · 80':Globe,Browser:Monitor,'cloud-init':Server,Worker:Container,Alloy:Activity,Loki:Server,Monitoring:Activity,'Node Exporter':Server,cAdvisor:Container}[name]
 if(Icon)return <Icon className="brand" color="#ffa252"/>
 return <img alt="" className={'brand '+(['GitHub','Helm','Ansible','Frontend'].includes(name)?'lightmark':'')} src={logos[keys[name]||name.toLowerCase()]}/>
}
function Architecture(){
 const tile=name=><div className="tile" key={name}><Mark name={name}/>{name}</div>
 return <div className="arch" role="group" aria-label="Personal Finance Tracker architecture">
 <div className="buildline">{['Git','GitHub','Jenkins','Docker','Docker Hub'].map((name,j)=><React.Fragment key={name}>{j>0&&<span className="wire across" aria-hidden="true"/>}{tile(name)}</React.Fragment>)}</div>
 {['Terraform','Azure VM','Ansible'].map(name=><React.Fragment key={name}><span className="wire down" aria-hidden="true"/>{tile(name)}</React.Fragment>)}
 <div className="fork" aria-hidden="true"><span className="wire down"/><span className="wire down"/><span className="wire down"/></div>
 <div className="branches">{['Backend','Frontend','Monitoring'].map(tile)}</div>
 <div className="metrics"><span className="wire down" aria-hidden="true"/>
 <div className="collectors">{tile('Node Exporter')}<b>+</b>{tile('cAdvisor')}</div>
 <span className="wire down" aria-hidden="true"/>{tile('Prometheus')}<span className="wire down" aria-hidden="true"/>{tile('Grafana')}</div>
 </div>
}
function Pathway({names,active}){
 return <div className="pathway">{names.map((n,j)=><div aria-current={active===j?"step":undefined} className="station" key={n}><Mark name={n}/>{n}</div>)}</div>
}
function config(p){
 if(p.name==='Personal Finance Tracker')return [
 'A full-stack income and expense tracker. Jenkins builds versioned containers and Ansible deploys them to Azure.',
 ['GitHub','Jenkins','Docker Hub'],['Terraform','Azure VM','Ansible'],
 [...stages,['Verify redeployment','We destroyed and recreated the Azure infrastructure. Jenkins discovered the new VM address and automatically redeployed the application and monitoring stack through Ansible.']],
 [['Git','GitHub','Jenkins'],['Jenkins','Docker','Docker Hub'],['Terraform','Azure VM'],['Jenkins','Azure VM'],['Docker Hub','Ansible'],['Ansible','Prometheus'],['Prometheus','Grafana'],['Jenkins','Ansible','Azure VM']]]
 if(p.name==='Nexora')return nexora
 if(p.name.startsWith('To-Do Pro'))return todo
}
function Repo({p}){
 return p.github?<a href={p.github} target="_blank" rel="noopener noreferrer">Repository <ArrowUpRight size={16}/></a>:null
}
export default function ProjectCard({p}){
 const ref=useRef(null),player=useRef(null)
 const [node,highlight]=useState(0)
 const [i,set]=useState(0),[playing,play]=useState(false)
 const data=config(p)
 const [summary,top,bottom,steps,paths]=data||[]
 useEffect(()=>{
  if(!playing)return
  const timer=setTimeout(()=>{
   if(node+1<paths[i].length)highlight(node+1)
   else if(i+1<steps.length){highlight(0);set(i+1)}
   else play(false)
  },Math.max(1900,Math.ceil(steps[i][1].length*42/paths[i].length)))
  return ()=>clearTimeout(timer)
 },[i,node,playing])
 if(!data)return <><h3>{p.name}</h3><p>{p.description}</p>{p.bullets?.map(b=><p key={b}>{b}</p>)}<Repo p={p}/></>
 function jump(n){play(false);highlight(0);set(n)}
 function start(){jump(0);player.current.showModal();player.current.scrollTop=0;play(true)}
 const title=data===todo?'To-Do Pro — React Application & AWS EC2 Deployment':p.name
 const finished=i===steps.length-1&&node===paths[i].length-1
 return <div className="project-grid">
 <div>{p.featured&&<small>Featured project</small>}<h3>{data===todo?'To-Do Pro':title}</h3><p>{data===todo?'A task manager with progress charts, date filters and PDF reports. Tasks stay saved in your browser.':summary}</p>
 <div className="project-actions"><button className="more" onClick={()=>{jump(0);ref.current.showModal();ref.current.scrollTop=0}}>Project details <ArrowUpRight size={16}/></button><Repo p={p}/></div></div>
 <CardFlow top={top} type={data===todo?"todo":data===nexora?"nexora":"finance"}/>
 <dialog className="finance" ref={ref} aria-label={title+' project details'} onClose={()=>play(false)}>
 <div className="finance-head"><b>{title}</b><button aria-label="Close" onClick={()=>ref.current.close()}><X/></button></div>
 <div className="finance-body">
 {data===todo&&<TodoMap Mark={Mark}/>}
 {title==='Nexora'&&<DevOps Mark={Mark}/>}
 {title==='Personal Finance Tracker'&&<><small>Overall architecture</small><Architecture/></>}
 <div className="overview-title"><small>Full workflow</small><button onClick={start}><Play size={16}/> Play walkthrough</button></div>
 {data===todo?<TodoOverview/>:<p>{summary}</p>}
 {steps.map(([title,body],k)=><div key={title} className="overview-row">
 <div><small>{String(k+1).padStart(2,'0')}</small> <b>{title}</b></div>

 <p>{body}</p></div>)}
 {data===todo&&<TodoNotes/>}
 {title==='Nexora'&&<Application Mark={Mark} Pathway={Pathway}/>}
 </div></dialog>
 <dialog ref={player} className="finance player" aria-label={title+' walkthrough'} onClose={()=>play(false)}>
 <div className="finance-head"><b>{title}</b><button aria-label="Back to project details" onClick={()=>player.current.close()}><X/></button></div>
 <div className="finance-body">
 <div className="toolbar"><button onClick={()=>{if(!playing&&finished)jump(0);play(!playing)}}>{playing?<Pause size={16}/>:<Play size={16}/>}{playing?'Pause':finished?'Replay':'Resume'}</button>
 <button disabled={!i} aria-label="Previous stage" onClick={()=>jump(i-1)}><ChevronLeft/></button>{i+1} / {steps.length}<button disabled={i===steps.length-1} aria-label="Next stage" onClick={()=>jump(i+1)}><ChevronRight/></button></div>
 <div className="blueprint"><Pathway names={paths[i]} active={node}/></div>
 <div aria-live="polite"><small>{paths[i][node]} · {node+1} of {paths[i].length}</small><h3>{steps[i][0]}</h3><p>{steps[i][1]}</p></div>
 <div className="stage-list">{steps.map(([title],n)=><button key={title} aria-pressed={i===n} onClick={()=>jump(n)}><Mark name={paths[n].at(-1)}/>{n+1}. {title}</button>)}</div>
 </div></dialog></div>
}
function CardFlow({top,type}){
 const nx=type==='nexora',pf=type==='finance'
 const bottom=nx?['Argo CD','Helm','K3s']:pf?['Terraform','Azure VM','Ansible']:['Nginx','AWS EC2','SCP']
 const node=name=><div className="flowbox" key={name}><Mark name={name}/><span>{name}</span></div>
 const arrow=left=><i aria-hidden="true" className={'route'+(left?' left':'')}/>
 return <div className={'blueprint cardflow '+type+'-flow'}>
 {node(top[0])}{arrow(false)}{node(top[1])}{arrow(false)}{node(top[2])}
 <div className="bridge" aria-hidden="true"><i/><i/><i/></div>
 {nx&&<div className="commit">Helm values update</div>}
 {node(bottom[0])}{arrow(!nx&&!pf)}{node(bottom[1])}{arrow(!nx)}{node(bottom[2])}
 </div>
}
