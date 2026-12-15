import fs from 'node:fs'
const file='dist/index.html'
let html=fs.readFileSync(file,'utf8').replace(/<script [^>]*src="([^"]+)"[^>]*><\/script>/,(_,src)=>'<script type="module">'+fs.readFileSync('dist/'+src,'utf8')+'</script>').replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/,(_,src)=>'<style>'+fs.readFileSync('dist/'+src,'utf8')+'</style>')
fs.writeFileSync(file,html)
