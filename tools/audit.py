import asyncio,re
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for vw in [(1280,900),(390,800)]:
            pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
            errs=[];bad=[]
            pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
            pg.on('console',lambda m: errs.append(m.text) if m.type=='error' and 'ERR_TUNNEL' not in m.text and 'fonts' not in m.text else None)
            await pg.goto('file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'..','index.html'))+'#home'); await pg.wait_for_timeout(400)
            info=await pg.evaluate("COURSES.map(c=>[c.id,c.lessons.length])")
            routes=['#home','#courses','#strategies','#strategy-tpc','#lab','#tools','#bench','#glossary','#discover','#plan']+[f'#course-{c[0]}' for c in info]+[f'#exam-{c[0]}' for c in info]+[f'#lesson-{c[0]}-{l}' for c in info for l in range(1,c[1]+1)]
            for r in routes:
                await pg.evaluate(f"location.hash='{r}'"); await pg.wait_for_timeout(110)
                t=await pg.evaluate("document.querySelector('#app').innerText")
                ow=await pg.evaluate("document.documentElement.scrollWidth>window.innerWidth+2")
                empt=await pg.evaluate("[...document.querySelectorAll('.widget')].filter(w=>!w.innerHTML.trim()).length")
                if re.search(r'undefined|NaN|\[\[|\{\{|\]\]|\^\^|<<<|>>>',t) or len(t)<200 or empt: bad.append((r,len(t),empt,re.findall(r'undefined|NaN|\[\[|\{\{|\^\^|<<<',t)[:2]))
                if ow and vw[0]<500: bad.append((r,'hscroll'))
            print(vw,'routes',len(routes),'bad',bad[:12],'errs',errs[:5])
            await pg.close()
        await b.close()
asyncio.run(main())
