const retry=document.getElementById('retry-load')
const reveal=()=>{ if(!document.querySelector('[data-ready]')) retry.hidden=false }
retry.onclick=()=>location.reload()
window.addEventListener('unhandledrejection',reveal)
window.addEventListener('error',reveal)
setTimeout(reveal,14000)
