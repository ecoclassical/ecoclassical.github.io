(function(){
  const S=window.SITE; if(!S){document.body.textContent='site-data.js did not load.';return;}
  const pages=S.pages, meta=S.meta, byId=new Map(pages.map(p=>[p.id,p]));
  const $=id=>document.getElementById(id), DOC='Documentation', TITLE='From the Spectrum of Costs to the Tent of Profits';
  const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text)x.textContent=text;return x;};
  const link=(id,text,cls)=>{const a=el('a',cls,text);a.href='#/'+id;return a;};
  const inSection=sec=>pages.filter(p=>p.section===sec);
  $('foot-edition').textContent=`Built ${meta.built} · source revision ${meta.commit}${meta.dirty?' · with local changes':''}`;

  const subs=items=>[...new Set(items.map(p=>p.sub).filter(Boolean))];      // lists inside a subsection, such as the designs

  // Pages under the names of their subsections, all visible. A section with one subsection shows no name.
  function list(items, box){
    const groups=[...new Set(items.map(p=>p.group))];
    for(const g of groups){
      const d=el('div','group');
      if(groups.length>1)d.append(el('p','group-name',g));
      const own=items.filter(p=>p.group===g);
      for(const p of own.filter(p=>!p.sub))d.append(link(p.id,p.title,'page'));
      for(const sub of subs(own)){const in_=own.filter(p=>p.sub===sub);d.append(link(in_[0].id,`${sub} (${in_.length})`,'page'));}      // one link, to its first page
      box.append(d);
    }
    return box;
  }
  // Side list: a tree. Each subsection opens and closes; the one with the page being read is open.
  function branch(name, links, count){
    const d=el('details','group'), t=el('summary','group-name',name);if(count)t.append(el('span','count',String(links.length)));d.append(t,...links);return d;
  }
  function tree(items, box){
    const groups=[...new Set(items.map(p=>p.group))];
    if(groups.length<2)return list(items,box);
    const links=x=>x.map(p=>link(p.id,p.title,'page'));
    for(const g of groups){const own=items.filter(p=>p.group===g);box.append(branch(g,[...links(own.filter(p=>!p.sub)),...subs(own).map(s=>branch(s,links(own.filter(p=>p.sub===s)),true))]));}
  }
  function mark(box, id, slug){
    for(const a of box.querySelectorAll('.page')){if(a.hash.split('/').pop()===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}
    for(const d of box.querySelectorAll('details'))d.open=!!d.querySelector('[aria-current]')||!!slug&&d.dataset.slug===slug;
  }

  // Top bar: one link for each section, to its first page.
  $('sections').append(Object.assign(el('a','','Contents'),{href:'#'}));
  for(const sec of meta.sections){const a=link(inSection(sec)[0].id,sec);a.dataset.section=sec;$('sections').append(a);}

  // Front page: the table of contents.
  for(const sec of meta.sections){
    const row=el('section','row'), head=el('div','row-head'), h=el('h2'), body=el('div'), all=sec===DOC?[]:inSection(sec);
    h.append(link(inSection(sec)[0].id,sec));head.append(h,el('p','',meta.section_text[sec]));
    if(sec===DOC){                                        // only the subjects: the reports are listed inside
      const g=el('div','groups');for(const [slug,name,ids] of meta.subjects)g.append(link('documentation/'+slug,`${name} (${ids.length})`,'page'));body.append(g);
    }else body.append(list(all,el('div','groups')));
    row.append(head,body);$('cards').append(row);
  }

  // Documentation: every report by subject, also those with a place in another section, and a search box that stays while reading.
  const docs=el('div'), find=el('input','find');find.type='search';find.placeholder='Find a report…';find.setAttribute('aria-label','Find a report');
  docs.append(find,link('documentation','List of reports','page'));
  for(const [slug,name,ids] of meta.subjects){const d=branch(name,ids.map(id=>link('documentation/'+id,byId.get(id).title,'page')),true);d.dataset.slug=slug;docs.append(d);}
  find.addEventListener('input',()=>{
    const terms=find.value.toLowerCase().split(/\s+/).filter(Boolean);
    for(const d of docs.querySelectorAll('.group')){
      for(const a of d.querySelectorAll('.page')){const p=byId.get(a.hash.split('/').pop()), key=[d.firstChild.firstChild.textContent,p.title,p.description].join(' ').toLowerCase();a.hidden=!terms.every(t=>key.includes(t));}
      d.hidden=!d.querySelector('.page:not([hidden])');d.open=terms.length?!d.hidden:!!d.querySelector('[aria-current]');
    }
  });
  const reports=[byId.get('documentation'),...meta.subjects.flatMap(x=>x[2]).map(id=>byId.get(id))];

  function step(a,p,sec,label){a.hidden=!p;if(p){a.href='#/'+(sec===DOC&&p.id!=='documentation'?'documentation/':'')+p.id;a.textContent=label(sec===DOC||p.section===sec?p.title:p.section+': '+p.title);}}
  function show(){
    const parts=location.hash.replace(/^#\/?/,'').split('/'), pg=byId.get(parts[1])||byId.get(parts[0]);   // #/page, #/documentation/page or #/documentation/subject
    const sec=pg&&(parts[0]==='documentation'?DOC:pg.section);
    for(const a of $('sections').children){if(pg?a.dataset.section===sec:!a.dataset.section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}
    $('landing').hidden=!!pg;$('viewer').hidden=!pg;document.body.classList.toggle('viewing',!!pg);
    document.title=pg?pg.title+' · Tent of Profits':TITLE+' · Research evidence';
    if(!pg)return;
    $('tree-title').textContent=sec;
    if(sec===DOC){
      if($('tree').firstChild!==docs)$('tree').replaceChildren(docs);
    }else if($('tree').dataset.section!==sec){$('tree').replaceChildren();tree(inSection(sec),$('tree'));}
    $('tree').dataset.section=sec;if(!find.value||sec!==DOC)mark($('tree'),pg.id,parts[1]);
    else for(const a of docs.querySelectorAll('.page')){if(a.hash.split('/').pop()===pg.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}
    const order=sec===DOC?reports:pages.filter(p=>p.section!==DOC||p.id==='documentation'), i=order.indexOf(pg);
    step($('prev'),order[i-1],sec,t=>'← '+t);step($('next'),order[i+1],sec,t=>t+' →');
    $('pdf').hidden=!pg.pdf;$('pdf').href=pg.pdf||'';$('standalone').href=pg.href;
    const active=$('tree').querySelector('[aria-current]');if(active)active.scrollIntoView({block:'nearest'});
    const src=pg.href+(parts[1]&&!byId.has(parts[1])?'#'+parts[1]:'');
    if($('frame').getAttribute('src')!==src)$('frame').setAttribute('src',src);
    $('treebox').open=!matchMedia('(max-width:760px)').matches;
  }
  window.addEventListener('hashchange',show);show();
})();
