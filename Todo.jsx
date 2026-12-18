import React from 'react'
import './todo.css'

const steps=[
 ['Build on Ubuntu',['React','Vite','dist/'],'I installed the dependencies with npm and built the React 19 app locally with Vite 7. The dist/ directory contained the HTML, bundled JavaScript, CSS and other static assets.'],
 ['Launch the EC2 instance',['AWS Console','VPC','AWS EC2'],'I launched a t3.micro instance running Amazon Linux 2023 in an existing VPC and public subnet. I checked the default route to the Internet Gateway and confirmed the instance had a public IPv4 address.'],
 ['Configure access',['Security group','SSH','AWS EC2'],'I created a security group that allowed public HTTP on port 80 and restricted SSH on port 22 to my current public IPv4 address (/32). I connected as ec2-user with an EC2 key pair.'],
 ['Set up Nginx',['AWS EC2','Nginx'],'I installed Nginx using DNF, started it with systemd and enabled it at boot. I checked that the service was running and created a staging directory in the EC2 user’s home directory.'],
 ['Transfer the build',['dist/','SCP','AWS EC2'],'From Ubuntu, I used SCP over SSH to copy the contents of dist/ into the remote staging directory. I verified that index.html and the generated assets were present on EC2.'],
 ['Publish the site',['Staging','Web root','Nginx'],'I copied the verified files into /usr/share/nginx/html/ with elevated privileges. Nginx served the static files directly. The EC2 host needed neither Node.js nor the Vite development server.'],
 ['Verify in a browser',['Nginx','HTTP · 80','Browser'],'I opened the public IPv4 address over HTTP and confirmed that the app and its assets loaded. React ran in the visitor’s browser. This deployment used HTTP without a custom domain or HTTPS.']
]
export const todo=[
 'Built a React-based task management application with progress tracking, reports and PDF export. Deployed it on AWS EC2 using Amazon Linux 2023, SSH, SCP and Nginx.',
 ['React','Vite','dist/'],['SCP','AWS EC2','Nginx'],
 steps.map(([title,,body])=>[title,body]),steps.map(([,path])=>path)
]
export function TodoMap({Mark}){
 const tile=(name,title=name)=><div className="tile"><Mark name={name}/>{title}</div>
 const right=<span aria-hidden="true" className="wire across"/>
 const down=<span aria-hidden="true" className="wire down"/>
 return <><small>Manual AWS deployment</small>
 <div className="arch todo-map" aria-label="Local build, manual transfer and HTTP delivery" role="group">
 <div className="todo-line">{tile('Ubuntu')}{right}{tile('React','React 19')}{right}{tile('Vite','Vite 7')}{right}{tile('dist/','dist/ assets')}</div>
 <div className="todo-drop">{down}{tile('SCP','SCP over SSH')}{down}</div>
 <div className="todo-line todo-host">{tile('Nginx')}{right}{tile('Web root','Web root')}{right}{tile('Staging')}{right}{tile('AWS EC2','EC2 · Amazon Linux')}</div>
 <div className="todo-drop visitor">{down}{tile('HTTP · 80')}{down}{tile('Browser','Visitor browser')}</div>
 <div className="todo-network"><Mark name="VPC"/><div><b>Existing VPC · Public subnet</b><p>Internet Gateway route and public IPv4</p></div><Mark name="Security group"/><div><b>Security group</b><p>SSH 22 · My IP only<br/>HTTP 80 · Public</p></div></div>
 </div></>
}
export function TodoNotes(){
 return <div className="nx-notes">
 <div><h4>Technology stack</h4><p>React 19 · Vite 7 · localStorage</p><p>AWS EC2 · Amazon Linux 2023 · Nginx · SSH · SCP</p></div>
 <div><h4>What I fixed</h4><p>When my public IP changed, I updated the SSH rule to resolve a timeout. I then fixed the key path and restricted the key to owner-read-only permissions.</p><p>I created the missing remote directory, rebuilt with Vite’s base set to / and copied the assets into the correct Nginx web root to replace the default page.</p></div>
 </div>
}
export function TodoOverview(){
 return <>
 <p>I developed To-Do Pro, a task management application using React 19 and Vite 7, and deployed it on AWS EC2 using Amazon Linux 2023 and Nginx. The application supports task creation, editing, filtering, sorting, progress tracking, browser notifications, date-range reports and PDF export. Tasks are saved in the browser’s localStorage.</p>
 <p>I built the production assets locally, configured the EC2 instance and security group manually, transferred the application files using SCP over SSH, and configured Nginx to serve the website over HTTP. I also troubleshot network connectivity, SSH key permissions, asset paths and web server configuration during deployment.</p>
 </>
}
