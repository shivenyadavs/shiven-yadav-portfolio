import {createRoot} from 'react-dom/client'
import {useState,useRef,useEffect} from 'react'
import {Profile} from './Profile'
import './style.css'

const projects = [
 {name:'Aegis SmartDrive',repo:'aegis-smart-drive',tag:'Local AI',stack:'React · Node.js · SQLite · Ollama',goal:'Find a document even when you forget its filename.',detail:'I built a staging area that checks documents for near-duplicates before saving them. Ollama generates embeddings locally. At 90% similarity or higher, the app flags a possible duplicate and lets the user keep both versions or replace the original. That matters when two nearly identical contracts differ by a single clause.'},
 {name:'Document Q&A',repo:'document-qa-transformer',tag:'Retrieval',stack:'Python · LangChain · FAISS',goal:'Give the model relevant passages before it answers.',detail:'I split documents into chunks, generated embeddings and built a FAISS index. At query time, similarity search selects passages to include in the prompt, giving the language model a source for its answer.'},
 {name:'Expense Tracker',repo:'Expense-Tracker-SaaS',tag:'Full stack',stack:'React · Node.js · Express · MongoDB',goal:'See which categories are pushing a budget off course.',detail:'I built a dashboard with charts, category reports and transaction filters. REST endpoints handle budgets and transactions, with JWT authentication and authorization for account access.'}
]
const docs=[
 ['01','SmartDrive','Private files stay on the laptop. Local models answer questions about indexed documents.','privacy offline local private laptop files'],
 ['02','Document Q&A','FAISS finds similar passages using embeddings. LangChain passes the retrieved text into the prompt.','rag retrieval vectors search similarity python'],
 ['03','Expense Tracker','Transaction filters and category charts show where spending goes. JWT protects account access.','budget money finance expenses react api'],
 ['04','Computer vision','At RV University I trained video classifiers and compared facial expression models using F1 scores.','internship tensorflow opencv emotion vision']
]
function Search(){
 const [query,set]=useState('private files')
 const words=[...new Set(query.toLowerCase().match(/[a-z0-9]+/g)??[])]
 const [weighted,rank]=useState(true)
 const index=docs.map(doc=>new Set(doc.join(' ').toLowerCase().split(/[^a-z0-9]+/)))
 const weight=(w:string)=>weighted?1+Math.log(5/(1+index.filter(row=>row.has(w)).length)):1
 const total=words.reduce((n,w)=>n+weight(w),0)||1
 const hits=docs.map((doc,i)=>({doc,score:words.reduce((n,w)=>n+(index[i].has(w)?weight(w):0),0)/total})).sort((a,b)=>b.score-a.score)
 const {doc,score}=hits[0]
 return <aside aria-label="Interactive retrieval example">
 <div className="bar"><b>⌘ &nbsp; Retrieval lab</b><small>● &nbsp; LOCAL</small></div>
 <div className="lab"><label htmlFor="q">Search four project notes</label>
 <input id="q" type="search" maxLength={80} value={query} onChange={e=>set(e.target.value)} placeholder="Try TensorFlow"/>
 <div className="chips">{['private files','FAISS','budget','video'].map(k=><button key={k} aria-pressed={query===k} onClick={()=>set(k)}>{k}</button>)}</div>
 <div className="trace">{hits.map(({doc,score})=><div key={doc[0]}><small>DOC {doc[0]}<br/>{Math.round(score*100)}%</small><div className="meter"><div style={{width:100*score+'%'}}/></div></div>)}</div>
 <div className="result" aria-live="polite"><small>{score?'TOP MATCH / '+doc[1]:'NO MATCH'}</small><p>{score?doc[2]:'Try a technology or topic, such as OpenCV or React.'}</p></div>
 <sup><button onClick={()=>rank(!weighted)}>{weighted?'Rare terms first ⇄':'Equal weights ⇄'}</button> Scores show matched query weight across local notes and tags. Try “video files”. No LLM calls.</sup></div></aside>
}
function Work(){
 const [active,set]=useState(0)
 const p=projects[active]
 return <section id="work"><small>MORE PROJECTS</small><h2>Inside the builds<i>.</i></h2>
 <div className="split"><div>{projects.map((item,i)=><button className="pick" key={item.repo} aria-pressed={active===i} onClick={()=>set(i)}><small>0{i+1}</small>{item.name}<span>↗</span></button>)}</div>
 <article key={p.repo}><small>{p.tag}</small><h3>{p.goal}</h3><p>{p.detail}</p><ol className="flow" aria-label="System architecture">{[['File parser','Ollama embeddings','Duplicate review','SQLite metadata'],['Text chunks','Embeddings','FAISS retrieval','LLM answer'],['React dashboard','Express API','JWT checks','MongoDB']][active].map(x=><li key={x}>{x}</li>)}</ol><b>{p.stack}</b><a className="btn" href={'https://github.com/shivenyadavs/'+p.repo}>View source on GitHub ↗</a></article></div></section>
}
const demos = [
 {name:'App Compiler AI',image:'compiler.jpg',repo:'App-Compiler_ai',url:'https://app-compiler-ai-frontend.vercel.app',alt:'CRM requirements compiled into structured roles and resources',copy:'Turn a software brief into a schema and runtime preview. Choose CRM System, compile the configuration, then inspect the roles and permissions.',metric:'870 ms median · 5/5 successful runs',note:'Chrome, 15 Dec 2026. From clicking Compile to the success message on the CRM template, after page load. Five runs took 946, 870, 861, 875 and 868 ms. Includes network and interface delays.'},
 {name:'MapMind',image:'map.png',repo:'MapMind',url:'https://github.com/shivenyadavs/MapMind/tree/main/data/eval/apartment_floorplan',alt:'MapMind apartment navigation graph from the evaluation dataset',copy:'MapMind turns floor plans into a graph for indoor navigation. It combines computer vision, A* pathfinding and a local language model. Explore the apartment example from input image to route graph.',metric:'7 nodes · 5 edges in the apartment example',note:'Counts from navigation_graph.json. The five recorded connections link rooms to a corridor. These counts describe one output, not detection accuracy.'},
]
function Showcase(){
return <section id="demos"><small>PROJECT SHOWCASE</small><h2>See the software in action<i>.</i></h2>
{demos.map(d=><div className="demo" key={d.repo}><a href={'./'+d.image} aria-label={'Enlarge '+d.name+' screenshot'}><img src={'./'+d.image} alt={d.alt}/></a><div><h3>{d.name}</h3><p>{d.copy}</p><details><summary>{d.metric}</summary><p>{d.note}</p></details><a className="btn" href={d.url}>{d.repo==='MapMind'?'View evaluation':'Live demo'} ↗</a>　<a href={'https://github.com/shivenyadavs/'+d.repo}>GitHub ↗</a></div></div>)}</section>
}
const snapshot={"gh":{"repos":47,"stars":19,"merged":36,"languages":[["HTML",12],["Python",9],["JavaScript",8],["Jupyter Notebook",6]]},"lc":{"All":237,"Easy":133,"Medium":93,"Hard":11,"rating":1533,"contests":5},"date":"2026-12-16"}
function Activity({data}:{data:typeof snapshot}){
 const {gh,lc}=data
 return <section id="activity"><h2>Coding activity<i>.</i></h2>
 <div className="dash">
 <article><small>GITHUB · {data.gh===snapshot.gh?'Snapshot': 'Updated'} {data.gh===snapshot.gh?snapshot.date:data.date}</small>
 <h3>{gh.merged} merged pull requests</h3><p>Across repositories outside my account, including a <a href="https://github.com/Dhanu0405/vehicle-rental-system/pull/1">GitHub Actions validation pipeline ↗</a>.</p>
 <h4>{gh.repos} public repositories · {gh.stars} stars</h4>
 <p>Primary languages by repository, excluding forks</p>
 {gh.languages.map(([name,count])=><div className="scale" key={name}>{name}<meter min={0} max={gh.repos} value={Number(count)}/>{count}</div>)}
 <a href="https://github.com/pulls?q=is%3Apr+author%3Ashivenyadavs+is%3Amerged+-user%3Ashivenyadavs">Browse merged work ↗</a></article>
 <article><small>LEETCODE · {lc===snapshot.lc?'Snapshot':'Updated'} {lc===snapshot.lc?snapshot.date:data.date}</small><h3>{lc.All} problems solved</h3>
 <p>Contest rating {lc.rating} across {lc.contests} contests</p>
 <div className="ring" style={{background:'conic-gradient(#44c49a 0 '+lc.Easy/lc.All*100+'%,#f5ba54 0 '+(lc.Easy+lc.Medium)/lc.All*100+'%,#ef7669 0)'}}><strong>{lc.All}</strong></div>
 <div className="legend"><span>Easy {lc.Easy}</span><span>Medium {lc.Medium}</span><span>Hard {lc.Hard}</span></div>
 <a href="https://leetcode.com/u/shivenyadavs/">View LeetCode profile ↗</a></article></div></section>
}
function Terminal(){
 const routes:Record<string,string>={about:'about',projects:'demos',research:'paper',skills:'skills',experience:'exp',stats:'activity',contact:'contact'}
 const [msg,setMsg]=useState('')
 return <details className="term"><summary>~/shiven $ &nbsp; Open terminal</summary>
 <form onSubmit={e=>{e.preventDefault();const field=e.currentTarget.querySelector('input')!;const key=field.value.trim().toLowerCase();if(Object.hasOwn(routes,key)){location.hash=routes[key];setMsg('Opened '+key)}else setMsg('Try one of the commands above.');field.value=''}}>
 {Object.entries(routes).map(([cmd,id])=><a key={cmd} href={'#'+id}>{cmd}</a>)}
 <input aria-label="Portfolio command" placeholder="Type a command and press Enter"/><output>{msg}</output></form></details>
}
function Brief(){
 return <aside className="brief"><small>RECRUITER OVERVIEW</small><h3>Software engineering · Applied ML</h3><p>B.Tech. (Hons.) CSE, AI & ML · RV University · 2027</p>
 <a href="#exp">Two computer vision internships ↗</a>
 <a href="#demos">App Compiler AI and MapMind ↗</a>
 <a href="#paper">IEEE research on image translation ↗</a>
 <a href="#activity">Open source and coding activity ↗</a>
 <a href="mailto:shivenyadavs@gmail.com">shivenyadavs@gmail.com ↗</a></aside>
}

function App(){
 const [data,update]=useState(snapshot)
 const [brief,toggle]=useState(false)
 const [dark,theme]=useState(()=>localStorage.getItem('palette')==='dark')
 useEffect(()=>{document.body.classList.toggle('dark',dark);localStorage.setItem('palette',dark?'dark':'light')},[dark])
 useEffect(()=>{if(location.hostname.endsWith('.vercel.app')||location.hostname==='localhost')
 fetch('/api/stats').then(r=>r.json()).then(d=>update({gh:d.gh||snapshot.gh,lc:d.lc||snapshot.lc,date:d.date})).catch(()=>{})},[])

 const modal=useRef<HTMLDialogElement>(null)
 const [playing,play]=useState(false)
 return <main id="top"><nav><a className="logo" href="#top">SY<i>/</i></a><div><a href="#demos">Work</a><a href="#exp">Experience</a><a href="#paper">Research</a><a href="#activity">Activity</a><a href="#skills">Skills</a></div><button className="switch" aria-pressed={dark} onClick={()=>theme(!dark)}>{dark?'☀ Light':'☾ Dark'}</button><a className="outline" href="#contact">Contact ↗</a></nav>
 <header><div><small>BENGALURU, INDIA &nbsp; / &nbsp; CLASS OF 2027</small>
 <h1>Shiven<br/>Yadav S<i>.</i></h1><h3>Software engineering & applied AI</h3>
 <p>I build local AI tools for private documents and computer vision systems for video. At RV University, I study computer science and research how models translate images across weather conditions.</p>
 <div className="actions"><a className="btn" href="#demos">Explore projects ↓</a><a download href="./Shiven-Yadav-S.pdf">Download résumé ↓</a></div>
 <div className="social"><a href="https://github.com/shivenyadavs">GitHub ↗</a><a href="https://www.linkedin.com/in/shiven-yadav-s/">LinkedIn ↗</a><button className="switch" aria-pressed={brief} onClick={()=>toggle(!brief)}>{brief?'Show retrieval lab':'Recruiter mode'}</button></div></div>{brief?<Brief/>:<Search/>}</header>
 <div className="stats">{[['2','AI/ML internships','#exp'],['IEEE','I3CTCON 2026','#paper'],['#114','GSSoC EXT 2024','#wins'],[String(data.lc.All),'LeetCode solves','#activity']].map(([n,t,url])=><a key={n} href={url}><b>{n}</b>{t}</a>)}</div>
 <Showcase/><Work/><Profile activity={<Activity data={data}/>}/><Terminal/><div className="end">© Shiven Yadav S <button onClick={()=>{play(true);modal.current?.showModal()}}>🎮 Play Rooftop Run</button></div>
 <dialog ref={modal} onClose={()=>play(false)}><button onClick={()=>modal.current?.close()}>Close ×</button>{playing&&<iframe title="Rooftop Run" src="./game.html"/>}</dialog></main>
}
createRoot(document.getElementById('root')!).render(<App/>)

