import re,subprocess,hashlib,os,sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
OUT=sys.argv[1] if len(sys.argv)>1 else 'dist'  # depoda: python3 kaynak/build.py ..
css=open('src/base.css').read()+'\n'+open('src/new.css').read()+'\n'+open('src/kare-ui.css').read()+'\n'+open('src/brand.css').read()
open(OUT+'/app.css','w').write(css)
names=[(1,'core'),(2,'api'),(3,'views'),(4,'create'),(5,'story'),(6,'actions'),(8,'camera'),(9,'extra'),(10,'polish'),(11,'dm'),(12,'more'),(13,'accounts'),(14,'time'),(15,'media'),(16,'call'),(17,'ig'),(18,'more'),(19,'poll'),(20,'tiktok'),(21,'swipeback'),(22,'trim'),(24,'live'),(25,'offline'),(26,'multiclip'),(27,'arfx'),(28,'store'),(29,'push'),(30,'video'),(31,'invite'),(32,'shake'),(33,'update'),(34,'capsule'),(35,'remix'),(36,'insights'),(38,'v2'),(39,'voice'),(7,'events')]
js='\n'.join(open(f'src/p{i}-{n}.js').read() for i,n in names)
js=js.replace("S.seen.has(uid)?'seen'","allSeen(uid)?'seen'").replace("S.seen.has(a)-S.seen.has(b)","allSeen(a)-allSeen(b)")
js=js.replace("const list=feedPosts();let h=greetHTML()+onboardHTML()+pushBanner()+liveStrip()+storyRow()+instHTML();","const list=feedPosts();let h='<div id=\"ptr\" class=\"ptr\"><i></i></div>'+greetHTML()+onboardHTML()+pushBanner()+liveStrip()+storyRow()+instHTML();")
js=js.replace("if(u===ME()){const l=c('[data-hl]');if(e.detail===0)return;return menuSheet(","if(u===ME()){return menuSheet(")
assert 'S.seen.has' not in js and 'id="ptr"' in js
open(OUT+'/app.js','w').write(js)
subprocess.run(['node','--check',OUT+'/app.js'],check=True)
print('built',len(js))

h=hashlib.md5((open(OUT+'/app.js').read()+open(OUT+'/app.css').read()).encode()).hexdigest()[:8]
ix=open(OUT+'/index.html').read()
ix=re.sub(r'href="app\.css(\?v=\w+)?"','href="app.css?v='+h+'"',ix)
ix=re.sub(r'src="app\.js(\?v=\w+)?"','src="app.js?v='+h+'"',ix)
open(OUT+'/index.html','w').write(ix)
sw=open(OUT+'/sw.js').read()
sw=re.sub(r"const C='kare-[^']*'","const C='kare-"+h+"'",sw)
sw=sw.replace("e.respondWith(fetch(e.request).then(","e.respondWith(fetch(e.request,{cache:'no-cache'}).then(")
sw=sw.replace("const CORE=['./','./app.js','./app.css',","const CORE=['./',")
open(OUT+'/sw.js','w').write(sw)
print('version',h)
