export function matches(page,query){return `${page.title} ${page.section} ${page.description}`.toLowerCase().includes(query.trim().toLowerCase());}
export function coverageText(cell){return `${cell.accepted} / ${cell.expected} accepted${cell.failed ? ` · ${cell.failed} failed` : ''}`;}
async function start(){
 const [pages,coverage,manifest,sections,tabConfig]=await Promise.all(['pages.json','coverage.json','manifest.json','sections.json','section-tabs.json'].map(async path=>{const r=await fetch(new URL(path,import.meta.url));if(!r.ok)throw new Error(`${path}: HTTP ${r.status}`);return r.json();}));
 const leavesOf=a=>a.flatMap(t=>t.children?leavesOf(t.children):[t]),firstLeaf=t=>t.children?firstLeaf(t.children[0]):t;const T=s=>{const c=tabConfig[s];return Array.isArray(c)?c:(c.variants?c.variants[0].tabs:c.tree);};const base=new URL('.',import.meta.url),url=path=>new URL(path,base).href,byId=new Map(pages.map(p=>[p.id,p])),current=document.body.dataset.page;
 const href=tab=>(tab=firstLeaf(tab),url(byId.get(tab.page).href)+(tab.native?'#tab='+encodeURIComponent(tab.native):tab.anchor?'#'+tab.anchor:''));
 for(const nav of document.querySelectorAll('[data-section-navigation]'))for(const section of sections){const a=document.createElement('a');a.href=href(T(section)[0]);a.textContent=section;a.dataset.section=section;if(current&&byId.get(current).section===section)a.setAttribute('aria-current','page');nav.append(a);}
 if(current){
  const page=byId.get(current),frame=document.querySelector('#report'),cfg=tabConfig[page.section],bar=document.querySelector('#section-tabs');let selected;const treeSpec=!Array.isArray(cfg)&&Array.isArray(cfg.tree),variants=Array.isArray(cfg)||treeSpec?null:cfg.variants,nat=new URLSearchParams(location.hash.slice(1)).get('tab'),flatOf=v=>leavesOf(v.tabs);const variant=variants?(variants.find(v=>flatOf(v).some(t=>t.page===current&&(!t.native||t.native===nat)))||variants.find(v=>flatOf(v).some(t=>t.page===current))||variants[0]):null,tabs=variant?variant.tabs:(treeSpec?cfg.tree:cfg);if(variants){const tg=document.createElement('div');tg.className='variant-toggle';tg.setAttribute('role','group');tg.setAttribute('aria-label','Analysis version');for(const v of variants){const a=document.createElement('a');a.textContent=v.label;a.href=href(v.tabs[0]);a.className='variant';if(v===variant)a.setAttribute('aria-pressed','true');tg.append(a);}bar.before(tg);}
  const flat=leavesOf(tabs),link=tab=>{const a=document.createElement('a');a.textContent=tab.label;a.href=href(tab);a.dataset.page=tab.page;if(tab.native)a.dataset.native=tab.native;if(tab.anchor)a.dataset.anchor=tab.anchor;return a;};
  let links=[];
  if(current==='documentation'){
    // The documentation viewer provides its own searchable tree and report toolbar.
    bar.hidden=true;
    document.querySelector('.report-toolbar').hidden=true;
  }else{
    const aside=document.createElement('aside');
    aside.className='figure-tree';
    const menu=document.createElement('details');
    menu.className='section-menu';
    menu.open=!matchMedia('(max-width:680px)').matches;
    const summary=document.createElement('summary');
    summary.textContent=page.section;
    menu.append(summary);
    const variantsMenu=document.querySelector('.variant-toggle');
    if(variantsMenu)menu.append(variantsMenu);
    const renderItems=(items,parent)=>{
      for(const item of items){
        if(!item.children){parent.append(link(item));continue;}
        const group=document.createElement('details'),label=document.createElement('summary');
        group.className='tree-group';group.open=true;label.textContent=item.label;
        group.append(label);renderItems(item.children,group);parent.append(group);
      }
    };
    bar.replaceChildren();renderItems(tabs,bar);
    if(flat.length>15){
      const filter=document.createElement('input');
      filter.type='search';filter.placeholder='Filter '+page.section.toLowerCase();
      filter.setAttribute('aria-label',filter.placeholder);
      filter.addEventListener('input',()=>{
        const query=filter.value.trim().toLowerCase();
        for(const leaf of bar.querySelectorAll('a'))leaf.hidden=!leaf.textContent.toLowerCase().includes(query);
        for(const group of bar.querySelectorAll('details')){
          group.hidden=!group.querySelector('a:not([hidden])');
          if(query&&!group.hidden)group.open=true;
        }
      });
      menu.append(filter);
    }
    menu.append(bar);aside.append(menu);
    const toolbar=document.querySelector('.report-toolbar'),wrap=document.createElement('div'),main=document.createElement('div');
    wrap.className='tree-body';main.className='tree-main';toolbar.before(wrap);
    wrap.append(aside,main);main.append(toolbar,frame);links=[...bar.querySelectorAll('a')];
  }
  const select=()=>{const native=new URLSearchParams(location.hash.slice(1)).get('tab');selected=flat.find(t=>t.page===current&&(t.anchor?t.anchor===location.hash.slice(1):t.native===native))||flat.find(t=>t.page===current)||{page:current};for(const a of links){const active=a.dataset.page===selected.page&&(a.dataset.native||'')===(selected.native||'')&&(a.dataset.anchor||'')===(selected.anchor||'');if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}for(const g of bar.querySelectorAll('.tab-group'))g.classList.toggle('has-current',!!g.querySelector('a[aria-current]'));};
  const applyNative=()=>{const doc=frame.contentDocument;if(!doc?.body||!selected.native)return;const tabs=doc.querySelector('#tabs')||doc.querySelector('#visual-tabs');if(tabs){const button=[...tabs.querySelectorAll('button')].find(b=>b.textContent===selected.native||b.dataset.visualTab===selected.native);button?.click();tabs.hidden=true;tabs.style.display='none';}if(current==='equations'||current==='closure-equations'){for(const e of doc.querySelectorAll('.wrap>h1,.wrap>.sub'))e.hidden=true;}};
  document.querySelector('#report-title').textContent=page.section;
  document.querySelector('#standalone').href=url(page.artifact);
  const load=()=>{select();const target=url(page.artifact)+(selected.native?'':location.hash);if(frame.contentWindow?.location.href!==target)frame.src=target;else applyNative();};
  load();window.addEventListener('popstate',load);window.addEventListener('hashchange',load);
  for(const a of links)a.addEventListener('click',e=>{if(a.dataset.page===current){e.preventDefault();history.pushState(null,'',a.href);load();}});
  window.addEventListener('message',e=>{if(!selected.native&&e.source===frame.contentWindow&&e.origin===location.origin&&typeof e.data?.reportHash==='string')history.replaceState(null,'',location.pathname+e.data.reportHash);});
  const attach=()=>{
   const win=frame.contentWindow,doc=frame.contentDocument;
   applyNative();
   if(doc.documentElement.dataset.leedsShellAttached)return;doc.documentElement.dataset.leedsShellAttached='true';
   for(const table of doc.querySelectorAll('table')){if(table.closest('.scroll,.table-responsive,.leeds-table-scroll'))continue;const wrap=doc.createElement('div');wrap.className='leeds-table-scroll';table.before(wrap);wrap.append(table);}
   const responsive=doc.createElement('style');responsive.textContent='html,body{max-width:100%} .wrap{box-sizing:border-box;max-width:100%;min-width:0}.leeds-table-scroll{max-width:100%;overflow:auto;contain:layout paint}.scroll{width:100%;max-width:100%;box-sizing:border-box;overflow:auto;position:relative;contain:layout paint} @media(max-width:680px){pre,code,.foot{overflow-wrap:anywhere;white-space:pre-wrap}.legend>*{min-width:0;max-width:100%}main{min-width:0} .cell-output-display{max-width:100%;overflow-x:auto;contain:layout paint}.math.display{display:block;max-width:100%;overflow-x:auto;contain:layout paint}.math.inline{display:inline-block;max-width:100%;overflow-x:auto;vertical-align:middle}}';doc.head.append(responsive);
   const sync=()=>{if(!selected.native)history.replaceState(null,'',location.pathname+win.location.hash);};win.addEventListener('hashchange',sync);
   if(current==='documentation'&&win.location.hash)sync();
   const old=win.history.replaceState.bind(win.history);win.history.replaceState=(...args)=>{old(...args);sync();};
   doc.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(e.defaultPrevented||!a||a.download||a.target==='_blank')return;const dest=new URL(a.href);const p=pages.find(p=>new URL(p.artifact,base).pathname===dest.pathname);if(p&&dest.origin===location.origin&&dest.pathname!==win.location.pathname){e.preventDefault();location.href=url(p.href)+dest.hash;}});
  };
  frame.addEventListener('load',attach);if(frame.contentDocument?.readyState==='complete'&&frame.contentDocument?.URL.includes('/evidence/'))attach();
  return;
 }
 document.querySelector('#edition').textContent=`Evidence edition · ${manifest.built_date} · source revision ${manifest.commit.slice(0,7)}${manifest.working_tree_dirty?' · local changes':''}`;
 const container=document.querySelector('#pages');
 const descriptions={Introduction:'Revised and submitted abstracts and the submitted Introduction.',Background:'The paper\'s Background section.',Model:'The draft model section, the submitted model overview, the equations of every arm and closure, the model, closure and arm descriptions, the changes from submitted to revised, and the switches and edits.',Design:'Scenario design, definitions and plots, and the demand channels and trade they act on.',Calibration:'Manuscript Section 5 (calibration) and the baseline plots.',Results:'Main and scenario highlights, scenario results, ANOVA, dendrograms, silhouette diagnostics, groups, PCA and other plots of the runs.',Discussion:'The sections of the December discussion outline.',Figures:'Manuscript figures by number, caption, section, PDF page and source, with candidates and archived figures.',Tables:'Manuscript tables by number, caption and PDF page, with supplementary and archived analyses.',Appendices:'The appendices of the revised paper.','Supplementary Material':'Supporting reports and plans by topic.'};
 for(const section of sections){const group=document.createElement('section');group.className='page-section';group.id=section.toLowerCase().replaceAll(' ','-');const a=document.createElement('a');a.className='page-card';a.href=href(T(section)[0]);a.textContent=section;const description=document.createElement('p');description.className='section-description';description.textContent=descriptions[section];group.append(a,description);container.append(group);}
}
if(typeof document!=='undefined')start().catch(error=>{(document.querySelector('#edition')||document.querySelector('#report-title')).textContent=`Evidence could not load: ${error.message}. Serve this folder over HTTP and retry.`;console.error(error);});
