import React from 'react'
import './nexora.css'

const tour=[
 ['Provision the Azure host',['Terraform','Azure VM'],'Terraform created the resource group, virtual network, subnet, security group, public IP, network interface and Ubuntu 24.04 VM. The required ssh_allowed_cidr limited SSH access. HTTP and HTTPS were allowed inbound.'],
 ['Bootstrap the cluster',['cloud-init','K3s','Argo CD'],'Cloud-init installs K3s and starts bootstrap-argocd.sh. The script waits for the cluster, sets up Helm and namespaces, installs Argo CD if needed, creates the runtime Secret if absent and registers the Nexora Application. This prepares the host separately from application releases.'],
 ['Trigger a build',['Git','GitHub','GitHub Actions'],'The repository contains the services, Dockerfiles, chart and Terraform code. Pushes to main trigger builds for changes under frontend/ or services/ and for changes to the workflow itself. Helm-only and Terraform-only changes skip this build. Manual runs are supported.'],
 ['Publish six images',['GitHub Actions','Docker','Docker Hub'],'Buildx builds the frontend, API Gateway, User, Product, Order and reconciliation worker images. Each gets latest and commit SHA tags. The worker shares the Order Service build context and uses a separate image name and command. Docker Hub credentials come from GitHub secrets.'],
 ['Commit the release',['GitHub Actions','Helm values','GitHub'],'Once all six images are published, the Actions bot updates their SHA tags in deploy/helm/nexora/values-azure.yaml and pushes the change. A failed build or push stops this update. The workflow neither runs the test suites nor deploys directly to Kubernetes.'],
 ['Reconcile the application',['Argo CD','Helm','K3s'],'Argo CD watches main and deploy/helm/nexora, renders the chart with the Azure values and syncs the nexora namespace. Pruning removes resources dropped from Git. Self-healing corrects drift from the desired configuration.'],
 ['Route application traffic',['Traefik','Nginx','API Gateway'],'The Azure chart enables Traefik Ingress. Nginx serves the Vite build and proxies same-origin /api requests to the gateway via Kubernetes DNS. The gateway routes requests to the appropriate FastAPI service.'],
 ['Configure workloads and storage',['K3s','PostgreSQL'],'Helm supplies ConfigMaps, Secret references, Services, resource requests and limits. Probes apply to workloads with health endpoints. The worker runs separately without an HTTP endpoint. Packaged SQL initializes three databases on a fresh persistent volume. The claim provides storage, not a backup.'],
]
export const nexora=[
 'A React and FastAPI storefront with inventory reservations and retry-safe checkout. GitHub Actions publishes six images and updates the Helm configuration for Argo CD.',
 ['GitHub','GitHub Actions','Docker Hub'],['Argo CD','Helm','K3s'],
 tour.map(([title,,body])=>[title,body]),tour.map(([,path])=>path)
]
export function DevOps({Mark}){
 const tile=(name,label=name)=><div className="tile" key={name}><Mark name={name}/>{label}</div>
 const down=<span className="wire down" aria-hidden="true"/>
 const right=<span className="wire across" aria-hidden="true"/>
 return <><small>Overall DevOps architecture</small>
 <div className="arch nexora-map" role="group" aria-label="Nexora image publishing, GitOps delivery and Azure provisioning">
 <div className="buildline">{['Git','GitHub','GitHub Actions','Docker','Docker Hub'].map((name,j)=><React.Fragment key={name}>{j>0&&right}{tile(name)}</React.Fragment>)}</div>
 {down}
 <div className="nx-grid">
 {tile('Terraform')}{tile('Helm','Helm values commit')}
 {down}{down}
 {tile('Azure VM')}{tile('Argo CD')}
 {down}{down}
 {tile('cloud-init')}{tile('Helm','Helm render')}
 {down}{down}
 {tile('K3s','K3s bootstrap')}{right}{tile('Kubernetes','K3s workloads')}
 </div>
 <div className="fork" aria-hidden="true">{down}{down}{down}</div>
 <div className="branches">{tile('React','Storefront')}{tile('FastAPI','APIs & worker')}{tile('PostgreSQL')}</div>
 </div>
 <p className="nx-status">Azure deployment tested previously · Resources since removed</p></>
}
function Notes(){
 return <div className="nx-notes">
 <div><h4>Local environments</h4><p>Docker Compose runs the app with its own PostgreSQL volume. For local Kubernetes testing, I used Helm with images loaded into kind.</p></div>
 <div><h4>Monitoring and deployment verification</h4><p>I deleted an API Gateway pod and verified its replacement reached 1/1 Running. During testing I observed Prometheus, Grafana, Loki and Alloy. The repository documents Alloy’s log forwarding to Loki.</p></div>
 </div>
}
export function Application({Mark}){
 const tile=(icon,title)=><div className="tile"><Mark name={icon}/>{title}</div>
 const down=<span className="wire down" aria-hidden="true"/>
 return <div className="nx-app"><Notes/>
 <small>Application architecture</small>
 <div className="arch app-map">
 {tile('Browser','Customer browser')}{down}
 {tile('React','React storefront')}{down}
 {tile('Nginx','Nginx · /api proxy')}{down}
 {tile('API Gateway','API Gateway')}
 <div className="fork" aria-hidden="true">{down}{down}{down}</div>
 <div className="branches">{['User','Product','Order'].map(name=><div key={name} className="db-path">
 {tile('FastAPI',name+' Service')}{down}{tile('PostgreSQL','nexora_'+name.toLowerCase()+'s')}</div>)}</div>
 <div className="worker-links">
 <p>Three databases share one PostgreSQL server.</p>
 <div className="db-path"><span className="wire down reverse"/>{tile('Worker','Reconciliation worker')}{down}{tile('FastAPI','Product Service')}</div>
 </div>
 </div>
 <p>In containers, Nginx forwards /api requests to the gateway. During local Vite development, the storefront can call the gateway directly.</p>
  <h4>Storefront and access</h4><p>Customers can browse, register, sign in, check out and review orders. The storefront restores authentication from sessionStorage and keeps the cart in localStorage. The User Service hashes passwords and issues expiring HS256 tokens. Backend checks use the stored CUSTOMER or ADMIN role. Public signup cannot assign roles. A guarded script promotes the first admin.</p>
 <h4>Inventory and checkout</h4><p>Only admins can create, edit or delete products. Stock operations use stable reservation UUIDs, PostgreSQL transactions and per-reservation advisory locks. A ledger tracks fencing generations and cancellation records.</p>
 <p>Customers see only their own orders. The Order Service stores digests of the idempotency key and normalized request alongside stable reservation IDs. Matching retries can replay the saved result. Reusing a key with a changed payload is rejected. The order, items and completed response commit together.</p>
 <h4>Release reconciliation</h4><p>When a stock release cannot be confirmed, a separate worker claims pending tasks from nexora_orders, retries the Product Service with backoff and marks successful releases complete. Its scope is limited to stock releases.</p>
 </div>
}