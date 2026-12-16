const get = async (url,options={}) => {
  const r = await fetch(url,{...options,signal:AbortSignal.timeout(6500)})
  if(!r.ok)throw Error(String(r.status))
  return r.json()
}
async function github(){
 const [one,two,prs]=await Promise.all([
 ...[1,2].map(page=>get('https://api.github.com/users/shivenyadavs/repos?per_page=100&sort=full_name&page='+page)),
 get('https://api.github.com/search/issues?q=author:shivenyadavs+is:pr+is:merged+-user:shivenyadavs&per_page=1')])
 if(two.length===100||prs.incomplete_results)throw Error('Partial data')
 const repos=one.concat(two).filter(r=>!r.fork)
 const counts={}
 for(const r of repos)if(r.language) counts[r.language]=(counts[r.language]||0)+1
 return {repos:repos.length,stars:repos.reduce((n,r)=>n+r.stargazers_count,0),merged:prs.total_count,languages:Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,4)}
}
async function leetcode(){
 const {data}=await get('https://leetcode.com/graphql/',{method:'POST',headers:{'Content-Type':'application/json',Referer:'https://leetcode.com/u/shivenyadavs/'},body:JSON.stringify({query:'{matchedUser(username:"shivenyadavs"){submitStatsGlobal{acSubmissionNum{difficulty count}}}userContestRanking(username:"shivenyadavs"){rating attendedContestsCount}}'})})
 const counts=Object.fromEntries(data.matchedUser.submitStatsGlobal.acSubmissionNum.map(x=>[x.difficulty,x.count]))
 return {...counts,rating:Math.round(data.userContestRanking.rating),contests:data.userContestRanking.attendedContestsCount}
}
export default async function handler(req,res){
 const [gh,lc]=await Promise.allSettled([github(),leetcode()])
 res.setHeader('Cache-Control',gh.value&&lc.value?'public, s-maxage=21600, stale-while-revalidate=86400':'public, s-maxage=600')
 res.json({gh:gh.value,lc:lc.value,date:new Date().toISOString().slice(0,10)})
}
