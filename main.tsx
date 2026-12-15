import {createRoot} from 'react-dom/client'
import {useState,useRef} from 'react'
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
 const hits=docs.map(doc=>({doc,score:words.filter(w=>doc.join(' ').toLowerCase().split(/[^a-z0-9]+/).includes(w)).length})).sort((a,b)=>b.score-a.score)
 const {doc,score}=hits[0]
 return <aside aria-label="Interactive retrieval example">
 <div className="bar"><b>⌘ &nbsp; Retrieval lab</b><small>● &nbsp; LOCAL</small></div>
 <div className="lab"><label htmlFor="q">Search four project notes</label>
 <input id="q" type="search" maxLength={80} value={query} onChange={e=>set(e.target.value)} placeholder="Try TensorFlow"/>
 <div className="chips">{['private files','FAISS','budget','video'].map(k=><button key={k} aria-pressed={query===k} onClick={()=>set(k)}>{k}</button>)}</div>
 <div className="trace">{hits.map(({doc,score})=><div key={doc[0]}><small>DOC {doc[0]}</small><div className="meter"><div style={{width:100*score/(words.length||1)+'%'}}/></div></div>)}</div>
 <div className="result" aria-live="polite"><small>{score?'TOP MATCH / '+doc[1]:'NO MATCH'}</small><p>{score?doc[2]:'Try a technology or topic, such as OpenCV or React.'}</p></div>
 <sup>Browser demo · Ranks by keyword overlap, without an LLM.</sup></div></aside>
}
function Work(){
 const [active,set]=useState(0)
 const p=projects[active]
 return <section id="work"><small>MORE PROJECTS</small><h2>Inside the builds<i>.</i></h2>
 <div className="split"><div>{projects.map((item,i)=><button className="pick" key={item.repo} aria-pressed={active===i} onClick={()=>set(i)}><small>0{i+1}</small>{item.name}<span>↗</span></button>)}</div>
 <article key={p.repo}><small>{p.tag}</small><h3>{p.goal}</h3><p>{p.detail}</p><b>{p.stack}</b><a className="btn" href={'https://github.com/shivenyadavs/'+p.repo}>View source on GitHub ↗</a></article></div></section>
}
const demos = [
 {name:'App Compiler AI',image:'compiler.jpg',repo:'App-Compiler_ai',url:'https://app-compiler-ai-frontend.vercel.app',alt:'CRM requirements compiled into structured roles and resources',copy:'Turn a software brief into a schema and runtime preview. Choose CRM System, compile the configuration, then inspect the roles and permissions.',metric:'870 ms median · 5/5 successful runs',note:'Chrome, 15 Dec 2026. From clicking Compile to the success message on the CRM template, after page load. Five runs took 946, 870, 861, 875 and 868 ms. Includes network and interface delays.'},
 {name:'MapMind',image:'map.png',repo:'MapMind',url:'https://github.com/shivenyadavs/MapMind/tree/main/data/eval/apartment_floorplan',alt:'MapMind apartment navigation graph from the evaluation dataset',copy:'MapMind turns floor plans into a graph for indoor navigation. It combines computer vision, A* pathfinding and a local language model. Explore the apartment example from input image to route graph.',metric:'7 nodes · 5 edges in the apartment example',note:'Counts from navigation_graph.json. The five recorded connections link rooms to a corridor. These counts describe one output, not detection accuracy.'},
]
function Showcase(){
return <section id="demos"><small>PROJECT SHOWCASE</small><h2>See the software in action<i>.</i></h2>
{demos.map(d=><div className="demo" key={d.repo}><a href={'./'+d.image} aria-label={'Enlarge '+d.name+' screenshot'}><img src={'./'+d.image} alt={d.alt}/></a><div><h3>{d.name}</h3><p>{d.copy}</p><details><summary>{d.metric}</summary><p>{d.note}</p></details><a className="btn" href={d.url}>{d.repo==='MapMind'?'View evaluation':'Live demo'} ↗</a>　<a href={'https://github.com/shivenyadavs/'+d.repo}>GitHub ↗</a></div></div>)}</section>
}
function App(){
 const modal=useRef<HTMLDialogElement>(null)
 const [playing,play]=useState(false)
 return <main id="top"><nav><a className="logo" href="#top">SY<i>/</i></a><div><a href="#demos">Work</a><a href="#exp">Experience</a><a href="#paper">Research</a><a href="#skills">Skills</a></div><a className="outline" href="#contact">Contact ↗</a></nav>
 <header><div><small>BENGALURU, INDIA &nbsp; / &nbsp; CLASS OF 2027</small>
 <h1>Shiven<br/>Yadav S<i>.</i></h1><h3>Software engineering & applied AI</h3>
 <p>I build tools that search private files, answer questions from documents and make spending easier to understand. I study computer science at RV University.</p>
 <div className="actions"><a className="btn" href="#demos">Explore projects ↓</a><a download href="./Shiven-Yadav-S.pdf">Download résumé ↓</a></div>
 <div className="social"><a href="https://github.com/shivenyadavs">GitHub ↗</a><a href="https://www.linkedin.com/in/shiven-yadav-s/">LinkedIn ↗</a></div></div><Search/></header>
 <div className="stats">{[['8.99','CGPA / 10','#about'],['IEEE','I3CTCON 2026','#paper'],['#114','GSSoC EXT 2024','#wins'],['200+','LeetCode solves','#wins']].map(([n,t,url])=><a key={n} href={url}><b>{n}</b>{t}</a>)}</div>
 <Showcase/><Work/><Profile/><div className="end">© Shiven Yadav S <button onClick={()=>{play(true);modal.current?.showModal()}}>🎮 Play Rooftop Run</button></div>
 <dialog ref={modal} onClose={()=>play(false)}><button onClick={()=>modal.current?.close()}>Close ×</button>{playing&&<iframe title="Rooftop Run" src="./game.html"/>}</dialog></main>
}
createRoot(document.getElementById('root')!).render(<App/>)

