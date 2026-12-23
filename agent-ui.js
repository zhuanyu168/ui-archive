'use strict';
(() => {
  const core = UIAgent, box = $('#agent-messages'), input = $('#agent-input');
  let state, serviceReady=false, modelEnabled=false, serviceLabel='模型辅助', serviceProvider='', retry=null, filterSnapshot=null, generation=0;
  let attachment=null,uploadsAvailable=false;
  const picker=$('#agent-provider');
  const providerLabels={gpt:'GPT-6.3 Astra',deepseek:'DeepSeek',basic:'基础检索'};
  let providers=[];
  function selectProvider(id){
    const selected=providers.find(p=>p.provider===id);
    serviceProvider=selected?.provider||'basic';
    modelEnabled=Boolean(selected);
    uploadsAvailable=selected?.uploads===true;
    serviceLabel=providerLabels[serviceProvider];
    picker.value=serviceProvider;
    mode();
  }
  picker.addEventListener('change',()=>selectProvider(picker.value));
  const drafts=new Map();
  const el=(tag,className,text)=>{const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;};
  function scroll() {box.scrollTop=box.scrollHeight;}
  function button(action,label,symbol,id,text=false) {
    const node=el('button',text?'agent-command':'icon-button');
    node.type='button';node.dataset.agentAction=action;if(id)node.dataset.entry=id;
    node.title=label;node.setAttribute('aria-label',label);
    if(symbol){const mark=el('i');mark.dataset.lucide=symbol;node.append(mark);}
    if(text)node.append(el('span','',label));
    return node;
  }
  function remember(node,text=node.textContent) {if(node._history)node._history.content=text.slice(0,6000);}
  function prose(node,text) {
    node.querySelectorAll(':scope > p, :scope > .agent-answer').forEach(p=>p.remove());
    node.querySelector('.agent-author').after(AgentFormat.render(text));remember(node,text);
  }
  function followUps(node,values=[]) {
    if(!values.length)return;
    const group=el('section','agent-choices');group.setAttribute('aria-label','继续对话');
    const head=el('div','agent-choices-heading');head.append(el('h3','','继续聊聊'),button('dismiss-choices','收起建议','x'));
    const options=el('div','agent-choice-options');
    values.forEach((text,index)=>{
      const option=button('prompt',text,'',null,true);option.className='agent-choice-option';option.dataset.prompt=text;
      option.prepend(el('span','agent-choice-number',String(index+1)));
      const arrow=el('i');arrow.dataset.lucide='arrow-right';option.append(arrow);options.append(option);
    });
    const form=el('form','agent-choice-custom'),label=el('label');
    const mark=el('i');mark.dataset.lucide='pencil';
    const field=el('input');field.type='text';field.maxLength=2000;field.placeholder='其他想法…';field.setAttribute('aria-label','补充你的想法');
    label.append(mark,field);
    const send=button('','发送补充','arrow-up');send.removeAttribute('data-agent-action');send.type='submit';send.disabled=true;
    field.addEventListener('input',()=>send.disabled=!field.value.trim());
    field.addEventListener('keydown',event=>{if(event.key==='Enter'&&event.isComposing)event.preventDefault();});
    form.addEventListener('submit',event=>{event.preventDefault();if(!state.busy&&field.value.trim())submit(field.value.trim());});
    form.append(label,send);group.append(head,options,form);node.append(group);hydrate();
  }
  function message(text,role='assistant',natural=false) {
    if(role==='user'){
      const welcome=box.querySelector('.agent-welcome');
      if(welcome)welcome.hidden=true;
      box.querySelectorAll('.agent-choices').forEach(group=>group.hidden=true);
    }
    const node=el('div','agent-message agent-message-'+role);
    node.append(el('span','agent-author',role==='user'?'你':'小签'));
    const split=text.indexOf('\n');
    if(role==='assistant'&&natural)node.append(AgentFormat.render(text));
    else if(role==='assistant'&&split>0)node.append(el('p','agent-message-lead',text.slice(0,split)),el('p','agent-message-context',text.slice(split+1)));
    else node.append(el('p','',text));
    box.append(node);
    node._history={role,content:text};state.history.push(node._history);
    state.history=state.history.slice(-12);scroll();return node;
  }
  function actions(parent,items) {
    const rail=el('div','agent-actions');
    for(const item of items) {
      const b=button(item.action,item.label,item.symbol||'',item.id,true);
      if(item.prompt)b.dataset.prompt=item.prompt;
      rail.append(b);
    }
    parent.append(rail);hydrate();scroll();
  }
  function mode() {
    const label=modelEnabled?serviceLabel:'基础检索';
    $('#agent-mode').textContent=label+' · '+entries().length+' 个设计';
    $('#agent-composer-mode').textContent=label;
  }
  function busy(value) {
    state.busy=value;input.readOnly=value;
    picker.disabled=value;
    const send=$('#agent-send');
    send.disabled=!value&&!input.value.trim()&&!attachment;send.title=value?'停止请求':attachment?'分析文件':'发送';send.setAttribute('aria-label',send.title);
    $('#agent-attach').disabled=value;$('#agent-file').disabled=value;
    $('#agent-attachment').querySelectorAll('button').forEach(b=>b.disabled=value);
    send.replaceChildren();const i=el('i');i.dataset.lucide=value?'square':'arrow-up';send.append(i);
    $('#agent-status').textContent=value?'正在整理需求…':'';hydrate();
  }
  function cancel(notify=false) {
    state.seq=++generation;state.controller?.abort();state.controller=null;
    const wasBusy=state.busy;busy(false);
    if(wasBusy&&notify)message('已停止这次请求，原有需求仍保留。');
  }
  function resetConversation() {
    if(state)cancel();
    attachment=null;drafts.clear();$('#agent-attachment').replaceChildren();$('#agent-attachment').hidden=true;$('#agent-file').value='';
    state={constraints:core.empty(),brief:core.emptyBrief(),seen:[],last:[],selected:[],history:[],busy:false,seq:generation,controller:null,pending:null,anchor:null};
    retry=null;filterSnapshot=null;box.replaceChildren();input.value='';$('#agent-selection').hidden=true;busy(false);mode();
    const welcome=message('最近在做什么项目？我们从这里聊起。');
    welcome.classList.add('agent-welcome');
    welcome.prepend(el('h3','','你好，我是小签'));
    actions(welcome,[
      {action:'prompt',label:'聊聊设计方向',symbol:'message-circle',prompt:'我想做一个个人网站，还没想好整体感觉，先聊聊设计方向'},
      {action:'prompt',label:'找工作台参考',symbol:'layout-dashboard',prompt:'找适合业务系统的清爽 UI'},
      {action:'prompt',label:'比较校园方案',symbol:'columns-2',prompt:'比较清晰工作台和教务校园门户'}
    ]);
    if(serviceReady&&!modelEnabled&&picker.hidden)actions(welcome,[{action:'model-consent',label:'启用模型辅助',symbol:'sparkles'}]);
  }
  function toggle(open,focus=false) {
    $('#agent-panel').hidden=!open;
    $('#agent-launcher').setAttribute('aria-expanded',String(open));
    $('#agent-launcher').setAttribute('aria-label',open?'收起 UI 灵感助手':'打开 UI 灵感助手');
    document.body.classList.toggle('agent-open',open);
    if(open){scroll();input.focus({preventScroll:true});}else if(focus)$('#agent-launcher').focus({preventScroll:true});
  }
  function currentEntry(id) {return entries().find(e=>e.id===id);}
  function validateEntry(id) {const entry=currentEntry(id);if(!entry)message('这个作品已移除，请重新检索。');return entry;}
  function selection() {
    state.selected=state.selected.filter(id=>currentEntry(id));
    const rail=$('#agent-selection');rail.replaceChildren();rail.hidden=!state.selected.length;
    for(const id of state.selected)rail.append(button('unselect','移除 '+currentEntry(id).title,'x',id,true));
    const compare=button('compare-selected','比较 '+state.selected.length+' 项','columns-2',null,true);compare.disabled=state.selected.length<2;rail.append(compare);hydrate();
  }
  function syncData() {
    if(!state)return;
    mode();selection();
    box.querySelectorAll('.agent-result').forEach(row=>{
      const entry=currentEntry(row.dataset.entry);
      row.querySelectorAll('button').forEach(b=>b.disabled=!entry);
      const favoriteButton=row.querySelector('[data-agent-action="favorite"]');
      if(favoriteButton&&entry){const active=saved.favorites.includes(entry.id);favoriteButton.setAttribute('aria-pressed',String(active));favoriteButton.title=active?'取消收藏':'收藏';favoriteButton.setAttribute('aria-label',favoriteButton.title);}
      const available=row.querySelector('.agent-availability');
      available.textContent=entry?'':'作品已移除';
    });
  }
  function resultList(parent,results,recommendations=[]) {
    const list=el('div','agent-results');
    for(const result of results) {
      const e=result.entry, row=el('article','agent-result');row.dataset.entry=e.id;
      const head=el('div','agent-result-head');
      const imageButton=button('detail','查看 '+e.title,'',e.id);
      imageButton.className='agent-result-image';const img=el('img');img.src=e.image;img.alt=e.title+' 设计预览';img.width=108;img.height=81;imageButton.append(img);
      const copy=el('div','agent-result-copy');
      const title=button('detail',e.title,'',e.id,true);title.className='agent-result-title';
      copy.append(title,el('span','agent-result-meta',e.category+' / '+e.style),el('span','agent-result-fit',result.gaps.length?'部分贴合':'较贴合'));head.append(imageButton,copy);row.append(head);
      const reason=recommendations.find(r=>r.entryId===e.id);
      if(reason)row.append(el('p','agent-result-advice',reason.reason));
      const reasons=el('ul','agent-reasons');
      for(const reason of result.evidence.slice(0,2))reasons.append(el('li','',reason));
      if(!result.evidence.length)reasons.append(el('li','','探索参考，暂无特定需求依据'));
      row.append(reasons);
      if(result.gaps.length)row.append(el('div','agent-result-gap',result.gaps.slice(0,2).join('；')));
      const tools=el('div','agent-result-tools');
      tools.append(button('detail','查看详情','arrow-up-right',e.id),button('favorite','收藏','bookmark',e.id),button('select','加入比较','columns-2',e.id),button('explain','为什么推荐','circle-help',e.id));
      if(e.preview){const preview=button('preview',e.id==='academic'?'打开交互方案':'打开方案合集','play',e.id,true);preview.classList.add('agent-result-open');tools.append(preview);}
      if(safeUrl(e.source)){const source=button('source','查看来源','external-link',e.id,!e.preview);source.classList.add('agent-result-open');tools.append(source);}
      row.append(tools,el('span','agent-availability'));list.append(row);
    }
    parent.insertBefore(list,parent.querySelector(':scope > .agent-actions'));syncData();hydrate();scroll();
  }
  async function personalize(node,results,text,seq,signal) {
    $('#agent-status').textContent='正在结合你的需求挑选参考…';
    const fingerprint=JSON.stringify(results.map(r=>core.project(r.entry)));
    try {
      const data=await api('recommend',text,results.map(r=>r.entry),signal,results);
      if(seq!==state.seq||signal.aborted)return;
      if(fingerprint!==JSON.stringify(results.map(r=>currentEntry(r.entry.id)).filter(Boolean).map(core.project))){node.append(el('p','agent-result-gap','作品资料已更新，请重新检索。'));return;}
      const ordered=data.recommendations.map(r=>results.find(item=>item.entry.id===r.entryId));
      node.querySelector('.agent-results')?.remove();
      prose(node,data.reply);
      if(ordered.length){resultList(node,ordered,data.recommendations);state.last=ordered.map(r=>r.entry.id);}
      followUps(node,data.followUps);
      remember(node,data.reply+'\n本次推荐（按展示顺序）：\n'+ordered.map((r,i)=>(i+1)+'. '+r.entry.title+'：'+data.recommendations[i].reason).join('\n'));
      state.anchor=node;
    } catch(error) {
      if(seq!==state.seq||signal.aborted)throw error;
      node.append(el('p','agent-result-gap','推荐说明暂未生成；现有匹配仍来自资料库。'+error.message));
      actions(node,[{action:'retry',label:'重试推荐说明',symbol:'rotate-ccw',prompt:text}]);
    }
  }
  async function search(intent,text,seq,signal,plan={}) {
    const previous=JSON.stringify(state.constraints);
    state.constraints=intent.constraints;
    if(intent.reset||JSON.stringify(state.constraints)!==previous)state.seen=[];
    if(intent.question) {
      state.pending='clarify';const node=message(plan.reply||intent.question,'assistant',Boolean(plan.reply));
      if(plan.followUps?.length){followUps(node,plan.followUps);return;}
      const choices=intent.question.includes('冲突')?[{action:'prompt',label:'取消色彩限制',prompt:'取消色彩限制'},{action:'prompt',label:'允许其他风格',prompt:'允许其他风格'},{action:'reset',label:'新需求'}]:[{action:'prompt',label:'业务系统',prompt:'业务系统'},{action:'prompt',label:'个人网站',prompt:'个人网站'},{action:'prompt',label:'产品电商',prompt:'电商网站'},{action:'prompt',label:'直接推荐',prompt:'直接推荐'}];
      actions(node,choices);return;
    }
    state.pending=null;
    const ranked=core.rank(entries(),state.constraints,{favorites:saved.favorites,currentIds:view==='notes'?[]:filteredEntries().map(e=>e.id),seen:intent.action==='more'?state.seen:[],explore:intent.action==='explore'});
    const scope=state.constraints.scope==='current'?'当前筛选':state.constraints.favoritesOnly?'我的收藏':'全部资料库';
    if(!ranked.items.length) {
      const reason=intent.action==='more'&&ranked.total?'当前条件下已经没有更多作品。':!ranked.scoped?'这个范围内没有作品。':'暂时没有满足这些条件的作品。';
      const node=message(reason+'\n'+scope+' · '+core.describe(state.constraints));
      if(state.constraints.unknown.length)node.append(el('div','agent-result-gap','部分作品资料未说明 '+state.constraints.unknown.map(v=>v.term).join('、')+'，不能将未知条件视为满足。'));
      const options=[];
      if(state.constraints.color.values.length||state.constraints.exclude.color.length||state.constraints.unknown.some(v=>/(?:色|蓝白|绿白)$/.test(v.term)))options.push({action:'prompt',label:'允许其他色彩',prompt:'允许其他色彩'});
      if(state.constraints.style.values.length||state.constraints.exclude.style.length)options.push({action:'prompt',label:'允许其他风格',prompt:'允许其他风格'});
      if(state.constraints.favoritesOnly||state.constraints.scope==='current'||state.constraints.kind.values.length)options.push({action:'prompt',label:'扩大到全部资料库',prompt:'扩大到全部资料库'});
      options.push({action:'reset',label:'新需求',symbol:'message-circle-plus'});actions(node,options);
      if(modelEnabled&&serviceProvider!=='custom')await personalize(node,[],text,seq,signal);
      return;
    }
    state.last=ranked.items.map(r=>r.entry.id);state.seen=[...new Set([...state.seen,...state.last])];
    const node=message((intent.action==='explore'?'先给你几个探索参考。':'为你找到 '+ranked.items.length+' 个参考。')+'\n'+scope+' · '+core.describe(state.constraints));
    resultList(node,ranked.items);
    actions(node,[{action:'prompt',label:'换一批',prompt:'再换一批',symbol:'refresh-cw'},{action:'filter-preview',label:'应用筛选',symbol:'list-filter'}]);
    remember(node,node.textContent+'\n推荐顺序：'+ranked.items.map(r=>r.entry.title).join('、'));
    if(modelEnabled&&serviceProvider!=='custom')await personalize(node,ranked.items,text,seq,signal);
  }
  function relatedNotes(items) {
    const ids=new Set(items.flatMap(e=>e.noteIds|| (e.analysis?[e.id+'-analysis']:['clear','campus','control','academic'].includes(e.id)?['agent']:e.id==='ruaww'?['ruaww-note']:e.award?['awwwards']:[])));
    return allNotes().filter(n=>ids.has(n.id)).map(n=>({id:n.id,title:n.title,summary:n.summary,sections:n.sections.map(([h,p])=>[h,p.slice(0,4000)])}));
  }
  function context(text) {
    const explicit=core.resolve(text,entries(),state.last).slice(0,3);
    const ids=[...new Set([...explicit,...state.selected,...state.last])].filter(id=>currentEntry(id)).slice(0,6);
    return {entries:ids.map(id=>{const e=core.project(currentEntry(id));return {...e,summary:e.summary.slice(0,600),lessons:[],provenance:e.provenance.slice(0,300)};}),recentIds:state.last.filter(id=>ids.includes(id)),selectedIds:state.selected.filter(id=>ids.includes(id)),explicitIds:explicit.filter(id=>ids.includes(id)),brief:state.brief};
  }
  async function api(action,text,items,signal,matches=[]) {
    const body={action,text,constraints:state.constraints,history:state.history.slice(-12)};
    if(!picker.hidden){
      body.provider=serviceProvider;
      if(action==='interpret')body.context=context(text);
      else body.brief=state.brief;
    }
    if(action!=='interpret'){body.entries=items.map(core.project);body.notes=relatedNotes(items);}
    if(action==='recommend')body.matches=matches.map(r=>({entryId:r.entry.id,evidence:r.evidence,gaps:r.gaps}));
    const response=await fetch('/api/agent',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal});
    if(!response.ok){
      const error=await response.json().catch(()=>null);
      throw new Error(error?.message||(response.status===503?'模型服务尚未配置':response.status===504?'模型请求超时':response.status===429?'模型请求限流，请稍后重试。':'模型请求失败'));
    }
    const value=await response.json();
    if(action==='interpret'){if(!core.validPlan(value,body.context?.entries.map(e=>e.id)||[]))throw new Error('模型返回了无效的需求格式');return value;}
    if(action==='recommend'){if(!core.validRecommendation(value,items.map(e=>e.id)))throw new Error('模型返回了无效的推荐引用');return value;}
    if(!Array.isArray(value.sections)||value.sections.length>8||!value.sections.every(s=>s&&typeof s.heading==='string'&&s.heading.length<=100&&typeof s.text==='string'&&s.text.length<=4000&&Array.isArray(s.entryIds)&&s.entryIds.every(id=>items.some(e=>e.id===id))))throw new Error('模型返回了无效的引用');
    return value;
  }
  function resolveRequest(text,count,targetIds=[]) {
    let ids=targetIds.length?targetIds:core.resolve(text,entries(),state.last);
    if(!ids.length)ids=count===1?state.last.slice(0,1):state.selected;
    if(ids.length<count||ids.length>3) {
      const node=message(count===1?'你想了解哪个作品？':'请选择 2～3 个作品进行比较。');
      actions(node,state.last.map(id=>({action:count===1?'explain':'select',label:currentEntry(id)?.title||'作品已移除',id})));return null;
    }
    const items=ids.map(currentEntry).filter(Boolean);
    if(items.length<count){message('部分作品已移除，请重新选择。');return null;}
    return items;
  }
  async function explain(items,text,seq,signal) {
    const response=message('关于 '+items.map(item=>item.title).join('、'));
    const source=el(modelEnabled?'details':'div','agent-source-details');
    if(modelEnabled)source.append(el('summary','','作品资料与推荐依据'));
    for(const item of items) {
      const result=core.evaluate(item,state.constraints);
      const node=el('section','agent-source-item');node.append(el('h3','',item.title),el('p','',item.summary||'尚未填写设计笔记。'));
      const facts=el('div','agent-facts');
      if(result.evidence.length)facts.append(el('p','','推荐依据：'+result.evidence.join('；')));
      if(result.gaps.length)facts.append(el('p','','需要注意：'+result.gaps.join('；')));
      if(item.lessons?.length)facts.append(el('p','','可以借鉴：'+item.lessons.join('；')));
      facts.append(el('p','agent-provenance',item.provenance||'来源信息未记录'));node.append(facts);
      for(const note of relatedNotes([item]))actions(node,[{action:'note',label:'相关笔记：'+note.title,id:note.id,symbol:'file-text'}]);
      source.append(node);
    }
    response.append(source);remember(response);
    if(modelEnabled)await enrich('explain',text,items,seq,signal,response);scroll();
  }
  async function compare(items,text,seq,signal) {
    const node=message('比较 '+items.length+' 个方案\n当前需求：'+core.describe(state.constraints));
    const table=el('div','agent-comparison');
    const dimensions=[['分类与风格',e=>e.category+' / '+e.style+' / '+core.colors[e.color]],['用途与组织',e=>e.summary||'未记录'],['功能线索',e=>e.tags?.join(' / ')||'未记录'],['可借鉴点',e=>e.lessons?.join('；')||'未记录'],['限制与来源',e=>e.provenance||'未记录']];
    for(const [name,get] of dimensions) {
      const section=el('section','agent-comparison-section');section.append(el('h3','',name));
      for(const item of items){const row=el('div','agent-comparison-row');row.append(el('strong','',item.title),el('p','',get(item)));section.append(row);}
      table.append(section);
    }
    const source=el(modelEnabled?'details':'div','agent-source-details');
    if(modelEnabled)source.append(el('summary','','查看作品资料对照'));
    source.append(table);node.append(source);
    const results=items.map(item=>core.evaluate(item,state.constraints));
    const eligible=results.filter(r=>r.eligible).sort((a,b)=>b.score-a.score);
    let suggestion='尚未确定需求，可先按主要用途选择。';
    if(!eligible.length)suggestion='这些方案都未满足当前必须条件，建议继续检索。';
    else if(eligible[0].score>0)suggestion='按现有资料，'+eligible[0].entry.title+' 更贴合当前需求'+(eligible.length>1&&eligible[0].score===eligible[1].score?'；当前依据不足以区分同分方案。':'。');
    source.append(el('div','agent-comparison-suggestion','小签建议：'+suggestion));
    remember(node);
    if(modelEnabled)await enrich('compare',text,items,seq,signal,node);scroll();
  }
  async function enrich(action,text,items,seq,signal,node) {
    const data=await api(action,text,items,signal);
    if(seq!==state.seq||signal.aborted)return;
    const validItems=items.every(e=>currentEntry(e.id));
    if(!validItems){message('部分作品已移除，未展示模型补充。');return;}
    prose(node,'');const answer=node.querySelector(':scope > .agent-answer');
    for(const section of data.sections){const content=el('section','agent-model-section');content.append(el('h3','',section.heading),AgentFormat.render(section.text));answer.append(content);}
    remember(node,data.sections.map(s=>s.heading+'\n'+s.text).join('\n\n'));if(node.offsetHeight>box.clientHeight-32)state.anchor=node;scroll();
  }
  async function submit(text,{forceBasic=false,append=true}={}) {
    if(state.busy||!text.trim())return;
    if(text.length>2000){$('#agent-status').textContent='最多输入 2000 字，请缩短这条需求。';return;}
    if(append)message(text,'user');input.value='';
    const seq=++generation,controller=new AbortController();state.seq=seq;state.controller=controller;busy(true);
    state.anchor=null;
    const timer=setTimeout(()=>controller.abort('timeout'),115000);
    retry={text};
    try {
      let intent=core.parse(text,state.constraints,entries().flatMap(e=>e.tags||[]));
      const targets=core.resolve(text,entries(),state.last);
      if(intent.action==='search'&&targets.length){intent.constraints.keywords=targets.map(id=>currentEntry(id).title);intent.question='';}
      let plan={};
      if(modelEnabled&&!forceBasic){$('#agent-status').textContent='正在理解你说的设计方向…';plan=await api('interpret',text,[],controller.signal);intent=plan.intent;}
      if(seq!==state.seq||controller.signal.aborted)return;
      if(plan.brief)state.brief=plan.brief;
      if(intent.action==='chat'){
        state.constraints=intent.constraints;
        if(intent.reset){state.last=[];state.seen=[];state.selected=[];selection();}
        const node=message(plan.reply,'assistant',true);followUps(node,plan.followUps);if(node.offsetHeight>box.clientHeight-32)state.anchor=node;
      }
      else if(intent.action==='compare') {const items=resolveRequest(text,2,plan.targetIds);if(items){$('#agent-status').textContent='正在对照这几套方案…';await compare(items,text,seq,controller.signal);}}
      else if(intent.action==='explain'){const items=resolveRequest(text,1,plan.targetIds);if(items){$('#agent-status').textContent='正在整理适合你的设计建议…';await explain(items,text,seq,controller.signal);}}
      else await search(intent,text,seq,controller.signal,plan);
    } catch(error) {
      if(seq!==state.seq)return;
      if(controller.signal.aborted&&controller.signal.reason!=='timeout')return;
      const node=message((controller.signal.reason==='timeout'?'本次对话超时，已停止。':error.message)+'\n你可以重试，或使用基础检索。');
      actions(node,[{action:'retry',label:'重试',symbol:'rotate-ccw',prompt:text},{action:'fallback',label:'使用基础检索',symbol:'search',prompt:text}]);
    } finally {
      clearTimeout(timer);if(seq===state.seq){state.controller=null;busy(false);if(state.anchor){box.scrollTop+=state.anchor.getBoundingClientRect().top-box.getBoundingClientRect().top-16;}else scroll();}
    }
  }
  function snapshotFilters() {return {view,values:Object.fromEntries(['search','category','style','color','sort'].map(id=>[id,$('#'+id).value]))};}
  function showAttachment(){
    const rail=$('#agent-attachment');rail.replaceChildren();rail.hidden=!attachment;
    if(attachment){
      const img=el('img');img.src=attachment.image;img.alt='待分析文件预览';
      const copy=el('div');copy.append(el('strong','',attachment.file.name),el('span','',attachment.description));
      const remove=button('','移除文件','x');remove.removeAttribute('data-agent-action');
      remove.addEventListener('click',()=>{attachment=null;showAttachment();});rail.append(img,copy,remove);
    }
    busy(false);
  }
  async function attachFile(file){
    if(!file||state.busy)return;
    if(!uploadsAvailable){message('文件分析需要支持图片理解的模型，请在本地服务中选择 GPT-6.3 Astra 或 DeepSeek Flash。');return;}
    const seq=++generation;state.seq=seq;busy(true);$('#agent-status').textContent='正在读取文件…';
    try{
      const value=await AgentFileReader.read(file);
      if(seq!==state.seq)return;
      if(!AgentFiles.validFile(value.file))throw new Error('文件内容无法读取或过大，请换一个文件。');
      attachment=value;showAttachment();
    }catch(error){if(seq===state.seq){busy(false);$('#agent-status').textContent=error.message;}}
    finally{$('#agent-file').value='';}
  }
  async function analyzeFile(upload,prompt='分析这份 UI 的风格，并整理为可收录的设计草稿。'){
    if(state.busy)return;
    if(!uploadsAvailable){message('请选择支持图片理解的模型，再分析附件。');return;}
    const user=message(prompt+'\n附件：'+upload.file.name,'user');
    const thumb=el('img','agent-file-preview');thumb.src=upload.image;thumb.alt=upload.file.type==='document'?'文档文字预览':'上传的设计预览';user.append(thumb);
    attachment=null;showAttachment();input.value='';
    const seq=++generation,controller=new AbortController();state.seq=seq;state.controller=controller;busy(true);
    $('#agent-status').textContent='正在分析文件的布局、风格和分类…';retry={upload,prompt};state.anchor=null;
    const timer=setTimeout(()=>controller.abort('timeout'),60000);
    try{
      const response=await fetch('/api/agent',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({provider:serviceProvider,action:'analyze',text:prompt,file:upload.file}),signal:controller.signal});
      const value=await response.json();
      if(!response.ok)throw new Error(value.message||(response.status===504?'文件分析超时，请稍后重试。':'文件分析失败，请稍后重试。'));
      if(seq!==state.seq||controller.signal.aborted)return;
      if(!AgentFiles.validDraft(value.draft))throw new Error('分析返回的格式无效，请重试。');
      const d=value.draft,id='user-'+crypto.randomUUID();
      const analysis={filename:upload.file.name,type:upload.file.type,date:new Date().toLocaleDateString('en-CA'),observations:d.observations,recommendations:d.recommendations,uncertainties:d.uncertainties};
      const draft={...d,id,kind:'reference',image:upload.image,summary:AgentFiles.note(d),analysis};
      const node=message('已整理为 **'+d.title+'** 的分析草稿。\n\n'+[['观察 / 文件依据',d.observations],['设计建议',d.recommendations],['待确认',d.uncertainties]].filter(([,values])=>values.length).map(([heading,values])=>'### '+heading+'\n\n'+values.map(v=>'- '+v).join('\n')).join('\n\n'),'assistant',true);
      node.append(el('div','agent-draft-meta',d.category+' / '+d.style+' / '+core.colors[d.color]));
      actions(node,[{action:'draft-edit',label:'编辑并收录',symbol:'plus',id},{action:'draft-reanalyze',label:'重新分析',symbol:'rotate-ccw',id}]);
      drafts.set(id,{draft,upload,prompt,node});state.anchor=node;
    }catch(error){
      if(seq!==state.seq||controller.signal.aborted&&controller.signal.reason!=='timeout')return;
      const node=message(controller.signal.reason==='timeout'?'文件分析超时，已停止。':error.message);
      const retryButton=button('file-retry','重试分析','rotate-ccw',null,true);retryButton._upload=upload;retryButton.dataset.prompt=prompt;
      const rail=el('div','agent-actions');rail.append(retryButton);node.append(rail);hydrate();state.anchor=node;
    }finally{
      clearTimeout(timer);if(seq===state.seq){state.controller=null;busy(false);if(state.anchor)box.scrollTop+=state.anchor.getBoundingClientRect().top-box.getBoundingClientRect().top-16;}
    }
  }
  async function saveAnalysisNote(entry,node){
    const status=node?.querySelector('.agent-draft-save-status')||el('p','agent-draft-save-status');
    if(node&&!status.parentNode)node.append(status);
    status.textContent='已收录到网站，正在追加 design.md…';
    try{
      const {id,title,category,style,color,source,summary,analysis}=entry;
      const response=await fetch('/api/agent/notes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,title,category,style,color,source,summary,analysis})});
      if(!response.ok)throw new Error('网站已收录，但 design.md 保存失败。');
      status.textContent='已收录到网站，并追加到 design.md。';
      node?.querySelectorAll('[data-agent-action="notes-retry"]').forEach(b=>b.remove());
    }catch(error){
      status.textContent=error.message||'网站已收录，但 design.md 保存失败。';
      if(node&&!node.querySelector('[data-agent-action="notes-retry"]'))actions(node,[{action:'notes-retry',label:'重试保存笔记',symbol:'rotate-ccw',id:entry.id}]);
      toast(status.textContent);
    }
    remember(node||{textContent:''});
  }
  function filterPreview() {
    const c=state.constraints, node=message('将应用：'+core.describe(c));
    const remainder=[];
    for(const key of ['category','style','color','kind'])if(c[key].values.length>1)remainder.push('多个'+key+'选项');
    if(Object.values(c.exclude).some(v=>v.length))remainder.push('排除条件');
    if(c.unknown.length)remainder.push('未确认条件');
    if(c.keywords.length)remainder.push('功能关键词');
    if(c.favoritesOnly&&c.kind.values.length)remainder.push('收藏与归属的组合');
    if(c.scope==='current'&&$('#search').value)remainder.push('当前搜索词');
    if(remainder.length)node.append(el('div','agent-result-gap',remainder.join('、')+'仅保留在助手中；页面当前为单选筛选。'));
    actions(node,[{action:'filter-apply',label:'确认应用',symbol:'check'}]);
    node.querySelector('[data-agent-action="filter-apply"]').dataset.proposal=JSON.stringify(c);
  }
  function applyFilters(c) {
    if(!core.validConstraints(c)){message('筛选条件已失效，请重新选择。');return;}
    filterSnapshot=snapshotFilters();closeFilterMenu();
    $('#search').value='';
    for(const key of ['category','style','color'])$('#'+key).value=c[key].values.length===1?c[key].values[0]:c.scope==='current'?filterSnapshot.values[key]:'';
    view=c.favoritesOnly?'favorites':c.kind.values.length===1?c.kind.values[0]:c.scope==='current'?filterSnapshot.view:'all';render();
    const node=message('页面筛选已更新。');actions(node,[{action:'filter-undo',label:'恢复原筛选',symbol:'undo-2'}]);
  }
  $('#agent-messages').addEventListener('click',async event=>{
    const b=event.target.closest('[data-agent-action]');if(!b||b.disabled)return;
    const action=b.dataset.agentAction,id=b.dataset.entry;
    if(action==='dismiss-choices'){b.closest('.agent-choices').hidden=true;return;}
    if(action==='draft-edit'){
      const record=drafts.get(id);if(!record)return;
      if(currentEntry(id)){openDetail(currentEntry(id));return;}
      openAgentDraft(record.draft);return;
    }
    if(action==='draft-reanalyze'){const record=drafts.get(id);if(record)analyzeFile(record.upload,record.prompt);return;}
    if(action==='file-retry'){analyzeFile(b._upload,b.dataset.prompt);return;}
    if(action==='notes-retry'){const entry=currentEntry(id);if(entry)saveAnalysisNote(entry,drafts.get(id)?.node);return;}
    if(['detail','favorite','select','preview','source','explain'].includes(action)&&id&&!validateEntry(id))return;
    if(action==='prompt')submit(b.dataset.prompt);
    if(action==='reset'){resetConversation();input.focus({preventScroll:true});}
    if(action==='detail')openDetail(currentEntry(id));
    if(action==='favorite')favorite(id);
    if(action==='select'){
      if(!state.selected.includes(id)){if(state.selected.length>=3){message('一次最多比较 3 项，请先移除一个。');return;}state.selected.push(id);}selection();
    }
    if(action==='preview')window.open(currentEntry(id).preview,'_blank','noopener');
    if(action==='source')window.open(safeUrl(currentEntry(id).source),'_blank','noopener');
    if(action==='explain')submit('为什么推荐 '+currentEntry(id).title);
    if(action==='note')openNote(id);
    if(action==='filter-preview')filterPreview();
    if(action==='filter-apply')applyFilters(JSON.parse(b.dataset.proposal));
    if(action==='filter-undo'){
      if(!filterSnapshot){message('这次筛选已经恢复。');return;}
      closeFilterMenu();view=filterSnapshot.view;for(const [key,value]of Object.entries(filterSnapshot.values))$('#'+key).value=value;filterSnapshot=null;render();message('已恢复操作前的搜索、视图、筛选和排序。');
    }
    if(action==='retry'&&(b.dataset.prompt||retry))submit(b.dataset.prompt||retry.text,{append:false});
    if(action==='fallback'&&(b.dataset.prompt||retry)){
      if(picker.hidden){modelEnabled=false;mode();}else selectProvider('basic');
      submit(b.dataset.prompt||retry.text,{forceBasic:true,append:false});
    }
    if(action==='model-consent'){
      const node=message('启用模型后，当前消息和必要对话将发送给配置的模型服务。解释和比较还会发送选中作品的文字笔记，不发送图片。');actions(node,[{action:'model-enable',label:'确认启用',symbol:'check'}]);
    }
    if(action==='model-enable'){modelEnabled=true;mode();message('模型辅助已启用，本地资料检索仍负责确定作品。');}
  });
  $('#agent-selection').addEventListener('click',event=>{
    const b=event.target.closest('[data-agent-action]');if(!b)return;
    if(b.dataset.agentAction==='unselect'){state.selected=state.selected.filter(id=>id!==b.dataset.entry);selection();}
    if(b.dataset.agentAction==='compare-selected')submit('比较 '+state.selected.map(id=>currentEntry(id)?.title).filter(Boolean).join(' 和 '));
  });
  $('#agent-launcher').addEventListener('click',()=>toggle($('#agent-panel').hidden));
  $('#agent-close').addEventListener('click',()=>toggle(false,true));
  $('#agent-reset').addEventListener('click',()=>{resetConversation();input.focus({preventScroll:true});});
  $('#agent-expand').addEventListener('click',()=>{
    const expanded=$('#agent-panel').classList.toggle('agent-panel-expanded');
    document.body.classList.toggle('agent-expanded',expanded);
    const control=$('#agent-expand');control.setAttribute('aria-pressed',String(expanded));control.title=expanded?'收起阅读':'展开阅读';control.setAttribute('aria-label',control.title);
    control.replaceChildren();const mark=el('i');mark.dataset.lucide=expanded?'minimize-2':'maximize-2';control.append(mark);hydrate();
  });
  input.addEventListener('input',()=>{if(!state.busy)$('#agent-send').disabled=!input.value.trim()&&!attachment;$('#agent-status').textContent=input.value.length>=2000?'已达到 2000 字上限。':'';});
  input.addEventListener('paste',event=>{const text=event.clipboardData?.getData('text')||'';if(input.value.length-input.selectionEnd+input.selectionStart+text.length>2000)$('#agent-status').textContent='粘贴内容超过 2000 字，超出部分将截断。';});
  input.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing&&event.keyCode!==229){event.preventDefault();if(!state.busy)$('#agent-form').requestSubmit();}});
  $('#agent-form').addEventListener('submit',event=>{event.preventDefault();if(state.busy)cancel(true);else if(attachment)analyzeFile(attachment,input.value.trim()||undefined);else submit(input.value.trim());});
  $('#agent-attach').addEventListener('click',()=>$('#agent-file').click());
  $('#agent-file').addEventListener('change',event=>attachFile(event.target.files[0]));
  input.addEventListener('paste',event=>{const file=[...(event.clipboardData?.files||[])].find(f=>f.type.startsWith('image/'));if(file){event.preventDefault();attachFile(file);}});
  document.addEventListener('archive:draft-saved',event=>{
    const {id,entry}=event.detail,record=drafts.get(id);
    const node=record?.node||message('已收录 '+entry.title+'。');
    const edit=node.querySelector('[data-agent-action="draft-edit"]');
    if(edit){edit.querySelector('span').textContent='查看已收录设计';edit.setAttribute('aria-label','查看已收录设计');edit.title='查看已收录设计';}
    saveAnalysisNote(entry,node);
  });
  $('.agent-widget').addEventListener('keydown',event=>{if(event.key==='Escape'&&!$('#agent-panel').hidden){event.preventDefault();toggle(false,true);}});
  document.addEventListener('archive:changed',syncData);
  resetConversation();
  if(location.hash==='#assistant')toggle(true);
  if(location.protocol!=='file:')fetch('/api/agent/status').then(r=>r.ok?r.json():null).then(value=>{
    serviceReady=value?.configured===true;
    uploadsAvailable=value?.uploads===true;
    serviceProvider=value?.provider||'';
    if(!serviceReady)return;
    if(['gpt','deepseek'].includes(value.provider)){
      providers=(value.providers||[value]).filter(p=>['gpt','deepseek'].includes(p.provider));
      for(const id of [...providers.map(p=>p.provider),'basic'])picker.add(new Option(providerLabels[id],id));
      $('#agent-composer-mode').hidden=true;
      picker.hidden=false;
      selectProvider(value.provider);
    }else{
      serviceProvider='custom';
      actions(box.firstElementChild,[{action:'model-consent',label:'启用模型辅助',symbol:'sparkles'}]);
    }
  }).catch(()=>{});
})();
