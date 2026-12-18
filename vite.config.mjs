const [owner,repo] = (process.env.GITHUB_REPOSITORY || '').toLowerCase().split('/')
const url = process.env.SITE_URL || (repo ? 'https://'+owner+'.github.io/'+(repo===owner+'.github.io'?'':process.env.GITHUB_REPOSITORY.split('/')[1]+'/') : '')
export default {
 base:'./',
 plugins:[{name:'pages-meta',transformIndexHtml(){
  if(!url)return []
  const image=new URL('share.png',url).href
  return [
   {tag:'link',attrs:{rel:'canonical',href:url}},
   {tag:'meta',attrs:{property:'og:url',content:url}},
   {tag:'meta',attrs:{property:'og:image',content:image}},
   {tag:'meta',attrs:{property:'og:image:alt',content:'Manu Raj U A, DevOps and Cloud portfolio'}},
   {tag:'meta',attrs:{name:'twitter:image',content:image}}
  ]
 }}]
}