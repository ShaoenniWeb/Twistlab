// Only a project URL and a public sb_publishable_ key belong here.
const cloudConfig = {
 url: 'https://ilbetqnhfmlvwftrcctj.supabase.co',
 publishableKey: 'sb_publishable_QfIDhgTLhFynFeb6KCspng_k_E62u7S'
}

let accountId=''
const prefKey12=k=>(accountId?'tl12:'+accountId+':':'')+k
const prefs12=new Proxy({},{
 get:(_,k)=>localStorage.getItem(prefKey12(k)),
 set:(_,k,v)=>{localStorage.setItem(prefKey12(k),String(v));return true}
})
