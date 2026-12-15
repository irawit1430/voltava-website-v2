"""Run with Python Playwright and Chromium against the clean URL export."""
import re, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
base='http://localhost:3000'
routes=[x or '/' for x in re.findall('<loc>https://voltava.in([^<]*)</loc>',Path('out/sitemap.xml').read_text())]
errors=[]
links=set()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=browser.new_page(reduced_motion='reduce')
    p.set_default_timeout(5000)
    for width,height in [(390,844),(768,1024),(1440,900)]:
        p.set_viewport_size(dict(width=width,height=height))
        for path in routes:
            assert p.goto(base+path).status==200
            p.wait_for_function("document.fonts.status==='loaded'")
            if p.evaluate('document.documentElement.scrollWidth')>width:
                errors.append((width,path,'overflow'))
            if width==390:
                links.update(p.eval_on_selector_all('a','els=>els.filter(a=>a.origin===location.origin).map(a=>a.pathname+a.hash)'))
                if not p.title() or not p.locator('meta[name=description]').count() or p.locator('link[rel=canonical]').get_attribute('href').rstrip('/')!='https://voltava.in'+path.rstrip('/'):
                    errors.append((path,'metadata'))
            if path=='/':
                p.wait_for_timeout(450)
                p.screenshot(path=f'out/review/{width}.png')
        print(width,len(routes),errors,flush=True)
    for link in sorted(links):
        path,_,anchor=link.partition('#')
        if path not in routes:
            errors.append(link)
        elif anchor and f'id="{anchor}"' not in Path('out'+('/index' if path=='/' else path)+'.html').read_text():
            errors.append(link)
    print(len(links),'links',errors,flush=True)
    calls=[]
    def intercept(route):
        if route.request.method=='POST':
            calls.append(route.request.post_data_json['interest'])
        route.fulfill(json={'success':True},headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'})
    # Allow intercepted fetches despite preview-only CSP.
    p=browser.new_page(bypass_csp=True)
    p.set_default_timeout(4000)
    p.route('https://api.web3forms.com/**',intercept)
    for topic in ['OEM Partnership','Dealer','BESS','Careers','Business Partnership']:
        p.goto(base+'/contact?interest='+topic.split()[-1 if topic.startswith('Business') else 0])
        p.wait_for_function("document.querySelector('select').value!==''")
        assert p.locator('select').input_value()==topic
        p.locator('form button[type=submit]').click()
        assert p.locator('[aria-invalid=true]').count()>=3
        for name,value in [('name','QA'),('email','test@example.invalid'),('message','Test enquiry')]:
            p.locator(f'[name={name}]').fill(value)
        p.locator('form button[type=submit]').click()
        p.locator('form').wait_for(state='detached')
        assert calls[-1]==topic
        print('PASS',topic,flush=True)
    browser.close()
assert not errors,errors
