'use strict';
const A = 'assets/';
const seedEntries = [
  {id:'lando',title:'Lando Norris',kind:'reference',category:'品牌官网',style:'沉浸式 3D',color:'green',image:A+'lando-published.png',tags:['品牌识别','赛车','3D'],date:'2026-10-12',source:'https://www.awwwards.com/sites/lando-norris',award:'2025 年度网站 / 用户选择奖',score:'8.18',summary:'荧光黄绿与近黑建立鲜明的个人品牌。头盔、赛车和比赛信息共同构成视觉主线，交互围绕人物身份展开。',lessons:['选一个能代表品牌的对象，让它贯穿页面。','品牌色集中使用在重点内容与行动入口。','动效帮助连接内容，并保留清楚的导航。'],provenance:'Awwwards 官方作品展示图。获奖版本参考；SOTD 评分 8.18，并非全站热度排名。'},
  {id:'clear',title:'Agent-Light · 清晰工作台',kind:'own',category:'业务系统',style:'业务工作台',color:'blue',image:A+'clear-admin-1024.png',alternate:A+'clear-student-1024.png',tags:['预约审批','日程优先','蓝白'],date:'2026-10-11',preview:'previews/agent-light-directions-preview.html',summary:'以日程和待办为中心的校园会议室工作台。蓝白配色与紧凑信息层级，适合频繁预约、审批和查看使用情况。',lessons:['师生端把日程、空闲房间和预约放在首位。','管理端集中待审批事项、异常和使用情况。','明确区分预约状态与可执行操作。'],provenance:'本地候选方案 / 演示数据。预览包含三套方向，没有真实预约或设备控制。'},
  {id:'opal',title:'Opal Tadpole',kind:'reference',category:'产品电商',style:'简约排版',color:'neutral',image:A+'opal-published.png',tags:['产品展示','实物比例','电商'],date:'2026-10-12',source:'https://www.awwwards.com/sites/opal-tadpole',award:'2024 年度电商网站',score:'7.52',summary:'用手持实物直接表现摄像头的体积和比例。产品、功能演示和购买行动连贯组织，文字克制，画面具体。',lessons:['先展示真实对象，再解释功能。','使用手持或使用场景表达产品尺寸。','把规格信息与购买入口放在可预测的位置。'],provenance:'Awwwards 官方获奖展示图。原产品链接已跳转到新官网；此图对应历史获奖设计。'},
  {id:'campus',title:'Agent-Light · 轻盈校园',kind:'own',category:'业务系统',style:'轻盈清新',color:'green',image:A+'campus-student-1024.png',alternate:A+'campus-admin-1024.png',tags:['会议助手','青绿','自然语言'],date:'2026-10-11',preview:'previews/agent-light-directions-preview.html',summary:'以会议助手为主要入口，用温和的青绿配色组织预约、房间推荐和对话。适合希望通过自然语言完成预约的师生。',lessons:['助手先收集时间、人数与设备要求。','确认预约前展示可核对的结果。','管理任务保持明确的列表与状态。'],provenance:'本地候选方案 / 演示数据。预览包含三套方向；助手与预约流程不连接真实服务。'},
  {id:'lusion',title:'Lusion v3',kind:'reference',category:'品牌官网',style:'沉浸式 3D',color:'blue',image:A+'lusion-published.png',tags:['创意工作室','作品集','交互'],date:'2026-10-12',source:'https://www.awwwards.com/sites/lusion-v3',award:'2023 年度网站 / 开发奖',score:'8.25',summary:'克制的文字与导航配合大幅 3D 作品，内容成为视觉焦点。创意交互传达工作室的技术与艺术能力。',lessons:['通过作品本身建立信任。','给主要画面足够空间，减少周边噪声。','使用统一的排版连接不同作品。'],provenance:'Awwwards 官方历史获奖展示图。当前原站已经更新；SOTD 评分 8.25。'},
  {id:'control',title:'Agent-Light · 设备中枢',kind:'own',category:'业务系统',style:'业务工作台',color:'neutral',image:A+'control-admin-1024.png',alternate:A+'control-student-1024.png',tags:['设备管理','房间状态','石墨灰'],date:'2026-10-11',preview:'previews/agent-light-directions-preview.html',summary:'以房间与设备状态组织工作界面。石墨灰导航与青绿状态强调，让管理人员快速定位空间、识别异常和检查控制结果。',lessons:['房间状态与设备状态分开表达。','控制指令后保留待核实和失败状态。','把策略、审计和异常放进明确的业务路径。'],provenance:'本地候选方案 / 演示数据。预览包含三套方向，没有真实设备动作。'},
  {id:'igloo',title:'Igloo Inc',kind:'reference',category:'品牌官网',style:'沉浸式 3D',color:'neutral',image:A+'igloo-published.png',tags:['银灰材质','品牌世界','连续转场'],date:'2026-10-12',source:'https://www.awwwards.com/sites/igloo-inc',award:'2024 年度网站 / 开发奖',score:'7.92',summary:'银灰色场景、统一材质和连续转场构成完整的品牌世界。场景的空间感与叙事共同建立识别。',lessons:['用一致的材质、光线和场景保持整体感。','转场连接内容，而不只是装饰。','沉浸效果需要兼顾移动端和无障碍路径。'],provenance:'Awwwards 官方作品展示图。SOTD 评分 7.92；开发评分维度与该综合分不同。'},
  {id:'academic',title:'Agent-Light · 教务校园门户',kind:'own',category:'业务系统',style:'业务工作台',color:'warm',image:A+'academic-student-1440.png',alternate:A+'academic-admin-1440.png',tags:['校园门户','信息总览','熟悉感'],date:'2026-10-12',preview:'previews/agent-light-academic-preview.html',summary:'借鉴教务主页的深灰侧栏、白色页头与浅桃色日程区。快捷入口、月历和通知形成一屏总览，适合融入校园现有业务体验。',lessons:['以日程和快捷入口组织首屏。','熟悉的业务导航降低学习成本。','师生与管理角色保持清晰的职责边界。'],provenance:'本地第四套候选方案 / 演示数据。此图为重新设计的方案，未包含用户原始教务截图。'},
  {id:'messenger',title:'Messenger',kind:'reference',category:'互动体验',style:'插画趣味',color:'multi',image:A+'messenger-published.png',tags:['3D 游戏','角色配置','趣味互动'],date:'2026-10-12',source:'https://www.awwwards.com/sites/messenger',award:'2025 年度开发网站',score:'7.92',summary:'粉彩插画与 3D 角色风格一致。导航、角色配置和场景互动围绕游戏任务展开，视觉表现与操作形成同一个体验。',lessons:['让导航与内容处在同一个视觉世界中。','每次互动提供明确、及时的反馈。','保持角色和场景的造型语言一致。'],provenance:'Awwwards 官方作品展示图。SOTD 评分 7.92；未完成原站全部游戏行为验证。'},
  {id:'ruaww',title:'Ruaww · 知识小站',kind:'reference',category:'内容资讯',style:'编辑风格',color:'warm',image:A+'ruaww.png',tags:['个人知识库','留白','阅读'],date:'2026-10-11',source:'https://ruaww.com/',summary:'温暖的纸张感、克制的蓝色与偏阅读的排版，形成安静的个人知识空间。以内容索引和清晰目录支持持续浏览。',lessons:['用留白与文字层级组织阅读。','少量品牌色标记链接和当前位置。','让目录和内容检索容易找到。'],provenance:'公开页面的本地分析截图；没有访问受保护的资料。'},
  {id:'scout',title:'Scout Motors',kind:'reference',category:'产品电商',style:'简约排版',color:'warm',image:A+'scout.png',tags:['车辆实拍','品牌叙事','预约'],date:'2026-10-12',source:'https://www.awwwards.com/sites/scout-motors',award:'2025 年度电商网站',score:'7.60',summary:'真实车辆影像建立第一印象，随后展开车型、故事和预约入口。产品使用环境与行动路径相互衔接。',lessons:['让真实产品和使用场景成为主视觉。','按了解、比较、行动的顺序展开信息。','让主要行动始终容易找到。'],provenance:'分析时原站截图，当前版本可能与获奖时不同。SOTD 评分 7.60。'}
];
const noteEntries = [
 {id:'awwwards',title:'Awwwards：从六个获奖案例提炼设计方法',date:'2026-10-12',summary:'品牌识别、视觉重点、真实对象，以及围绕内容组织的交互。',sections:[['建立清晰的视觉记忆点','Lando Norris 用荧光黄绿、赛车和头盔表达个人品牌。Lusion 把大幅作品放在焦点位置。选择一个主要记忆点，让其余元素围绕它组织。'],['让展示通向行动','Opal 用手持实物表达尺寸；Scout 用真实车辆与使用场景吸引浏览。随后清楚展开功能、比较和购买或预约入口。'],['用交互表达内容','Igloo 的连续场景转场、Messenger 的角色导航让互动参与内容表达。动效需要有目的，并保留移动端、键盘和减少动态效果的使用路径。'],['理解评分的边界','案例依据年度奖项和公开 SOTD 分数选取，不是全站历史最高分排名。官方权重：设计 40%、可用性 30%、创造力 20%、内容 10%。获奖不代表每项可用性都最优。']],source:'https://www.awwwards.com/annual-awards/winners'},
 {id:'agent',title:'Agent-Light：四个方向，四种工作重点',date:'2026-10-12',summary:'从会议预约、审批和设备管理出发，比较四种界面组织方式。',sections:[['清晰工作台','适合频繁预约与审批，以日程、待办与状态列表组织工作。蓝白配色保持清楚、稳定的业务层级。'],['轻盈校园','适合助手优先的预约入口。青绿配色与温和的对话界面，引导师生确认时间、人数和设备要求。'],['设备中枢','适合管理人员以房间为单位检查设备和处理异常。石墨灰导航配合青绿状态，强调控制结果和待核实信息。'],['教务校园门户','适合融入已有校园系统。一屏整合日程、快捷入口、月历与通知，保持熟悉的导航和信息密度。'],['选择依据','先确定主要用户、使用频率与核心任务，再选择视觉方向。所有候选预览使用演示数据，尚未连接真实业务服务。']]},
 {id:'ruaww-note',title:'Ruaww：安静的个人知识空间',date:'2026-10-11',summary:'从阅读排版、纸张感和克制的品牌色，理解个人资料站的组织方式。',sections:[['观察到的风格','温暖的浅色底、较充分的留白和文字层级共同建立阅读感。少量蓝色标记链接与重点，内容比装饰更突出。'],['可用于你的资料库','保留简洁目录、可检索标签和明确的内容标题。界面可以保持中性，让不同设计的预览图带来色彩。'],['分析边界','观察来自公开页面，未进入受保护内容。此笔记是原有分析的节选，完整记录保存在 design.md 中。']],source:'https://ruaww.com/'}
];
const $ = s => document.querySelector(s);
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = name => `<i data-lucide="${name}"></i>`;
const hydrate = () => window.lucide?.createIcons();
const STORAGE = 'ui-archive-v1';
let saved = {entries:[],favorites:[]};
let view = 'all', editing = null, pendingImage = '', detailEntry = null, pendingDelete = null, toastTimer;
let imageVersion = 0;
const enums = UIAgent.enums;
for(const id of ['category','entry-category']){
 const select=$('#'+id);select.replaceChildren();
 if(id==='category')select.append(new Option('全部分类',''));
 ArchiveTaxonomy.categories.forEach(name=>select.append(new Option(name,name)));
}
function safeUrl(url) { try { const u = new URL(url); return ['https:','http:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } }
function validEntry(e) {
  return e && typeof e.id === 'string' && /^user-[a-z0-9-]+$/.test(e.id) && typeof e.title === 'string' && e.title.trim().length > 0 && e.title.length <= 80 && Object.entries(enums).every(([k,v])=>v.includes(k==='category'?ArchiveTaxonomy.category(e[k]):e[k])) && typeof e.image === 'string' && /^data:image\/(jpeg|png|webp);base64,[a-zA-Z0-9+/=]+$/.test(e.image) && e.image.length < 2400000 && Array.isArray(e.tags) && e.tags.length <= 12 && e.tags.every(t=>typeof t==='string' && t.length<=40) && typeof e.summary === 'string' && e.summary.length <=4000 && typeof e.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.date) && typeof e.source === 'string' && (!e.source || safeUrl(e.source)) && (e.analysis===undefined||AgentFiles.validAnalysis(e.analysis));
}
function normalizeEntry(e){const migrated=ArchiveTaxonomy.migrate(e);return {id:e.id,title:e.title.trim(),kind:e.kind,category:migrated.category,style:e.style,color:e.color,image:e.image,tags:migrated.tags,date:e.date,source:e.source,summary:e.summary,...(e.analysis?{analysis:JSON.parse(JSON.stringify(e.analysis)),lessons:[...e.analysis.recommendations]}:{}),provenance:e.analysis?'个人收录 / 小签文件分析草稿，经收录者确认。文件：'+e.analysis.filename:'个人收录 / 本地资料库。来源、图片与笔记由收录者提供。'};}
try { const value = JSON.parse(localStorage.getItem(STORAGE)); if(value && Array.isArray(value.entries) && Array.isArray(value.favorites)){saved.entries=value.entries.filter(validEntry).map(normalizeEntry);saved.favorites=value.favorites.filter(x=>typeof x==='string');} } catch { /* The gallery remains usable when storage is unavailable. */ }
function persist(next) {try {localStorage.setItem(STORAGE,JSON.stringify(next));saved=next;return true;}catch{toast('保存失败：浏览器存储空间不足或不可用，请导出备份。');return false;}}
function entries(){return [...seedEntries,...ArchiveCurated.entries,...saved.entries];}
function allNotes(){return [...noteEntries,...ArchiveCurated.notes,...saved.entries.filter(e=>e.analysis).map(e=>({id:e.id+'-analysis',title:e.title+' · UI 分析',date:e.analysis.date,summary:e.category+' / '+e.style,source:e.source,personal:true,entryId:e.id,sections:[['观察 / 文件依据',e.analysis.observations.join('\n')],['设计建议',e.analysis.recommendations.join('\n')],['待确认',e.analysis.uncertainties.join('\n')],['收录者确认的笔记',e.summary]].filter(([,text])=>text)}))];}
function toast(text){$('#toast').textContent=text;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,4000);}
function favorite(id){const favorites=saved.favorites.includes(id)?saved.favorites.filter(x=>x!==id):[...saved.favorites,id];if(persist({...saved,favorites})){render();if(detailEntry && detailEntry.id===id)openDetail(detailEntry);}}
function card(e){const active=saved.favorites.includes(e.id);return `<article class="design"><div class="cover-wrap"><button class="cover" data-detail="${e.id}" aria-label="查看 ${escapeHtml(e.title)}"><img src="${escapeHtml(e.image)}" alt="${escapeHtml(e.title)} 设计预览" loading="lazy"><span class="cover-action">${icon('arrow-up-right')}</span></button><button class="save" data-save="${e.id}" title="${active?'取消收藏':'收藏设计'}" aria-label="${active?'取消收藏':'收藏'} ${escapeHtml(e.title)}" aria-pressed="${active}">${icon('bookmark')}</button></div><div class="design-meta"><span class="avatar" aria-hidden="true">${e.kind==='own'?'AL':escapeHtml(e.title.slice(0,1))}</span><button class="meta-name" data-detail="${e.id}">${escapeHtml(e.title)}</button><span class="badge ${e.kind==='own'?'own':''}">${e.kind==='own'?'原创方案':'灵感参考'}</span></div><div class="design-sub"><span class="tags">${escapeHtml(e.tags.slice(0,2).join(' / '))}</span><span class="date">${e.score?'SOTD '+escapeHtml(e.score):escapeHtml(e.category)}</span></div></article>`;}
const filterNames = {category:'分类',style:'风格',color:'色彩',sort:'排序'};
let openFilter = null;
function filteredEntries(ignoreFilter) {
 const query = $('#search').value.trim().toLocaleLowerCase();
 return entries().filter(e =>
   (view !== 'own' && view !== 'reference' || e.kind === view) &&
   (view !== 'favorites' || saved.favorites.includes(e.id)) &&
   (!query || [e.title,e.category,e.style,e.summary,...e.tags].join(' ').toLocaleLowerCase().includes(query)) &&
   ['category','style','color'].every(f => f === ignoreFilter || !$('#'+f).value || e[f] === $('#'+f).value));
}
function syncFilterControls() {
 document.querySelectorAll('[data-filter]').forEach(button => {
   const key = button.dataset.filter, select = $('#'+key);
   const label = select.selectedOptions[0].textContent;
   button.querySelector('.filter-label').textContent = label;
   button.setAttribute('aria-label', filterNames[key]+'：'+label);
   button.setAttribute('aria-expanded', String(openFilter === key));
   button.classList.toggle('has-value', key !== 'sort' ? Boolean(select.value) : select.value !== 'curated');
 });
 if (openFilter) renderFilterMenu();
}
function renderFilterMenu() {
 const select = $('#'+openFilter), available = filteredEntries(openFilter);
 document.querySelectorAll('[data-filter-tab]').forEach(tab => {
   const active = tab.dataset.filterTab === openFilter;
   tab.setAttribute('aria-selected', String(active));
   tab.tabIndex = active ? 0 : -1;
 });
 $('#filter-pane').setAttribute('aria-labelledby', 'filter-tab-'+openFilter);
 $('#filter-menu-title').textContent = filterNames[openFilter];
 $('#filter-options').setAttribute('aria-label', filterNames[openFilter]);
 $('#filter-options').innerHTML = [...select.options].map(option => {
   const selected = option.value === select.value;
   const count = openFilter === 'sort' ? '' : `<span class="option-count">${available.filter(e => !option.value || e[openFilter] === option.value).length}</span>`;
   const swatch = openFilter === 'color' && option.value ? `<span class="color-swatch swatch-${option.value}" aria-hidden="true"></span>` : '';
   return `<button class="filter-option" role="option" aria-selected="${selected}" tabindex="${selected ? 0 : -1}" data-filter-value="${escapeHtml(option.value)}"><span class="option-name">${swatch}${escapeHtml(option.textContent)}</span>${count}<span class="option-check" aria-hidden="true">${selected ? icon('check') : ''}</span></button>`;
 }).join('');
 hydrate();
 positionFilterMenu();
}
function positionFilterMenu() {
 if (!openFilter) return;
 const available = window.innerHeight - $('.filter-region').getBoundingClientRect().bottom - 24;
 const floating = available < 220;
 $('#filter-menu').classList.toggle('is-floating', floating);
 $('#filter-menu').style.setProperty('--menu-height', (floating ? window.innerHeight-32 : available)+'px');
}
function openFilterMenu(key, focusOption = false) {
 openFilter = key;
 $('#filter-menu').hidden = false;
 $('#filter-backdrop').hidden = false;
 document.body.classList.add('filter-open');
 syncFilterControls();
 if (focusOption) $('#filter-options [aria-selected="true"]').focus();
}
function closeFilterMenu(restoreFocus = false) {
 if (!openFilter) return;
 const key = openFilter;
 openFilter = null;
 $('#filter-menu').hidden = true;
 $('#filter-backdrop').hidden = true;
 document.body.classList.remove('filter-open');
 syncFilterControls();
 if (restoreFocus) $(`[data-filter="${key}"]`).focus();
}
document.querySelectorAll('[data-filter]').forEach(button => {
 button.addEventListener('click', () => openFilter === button.dataset.filter ? closeFilterMenu() : openFilterMenu(button.dataset.filter));
 button.addEventListener('keydown', event => {
   if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
     event.preventDefault();
     openFilterMenu(button.dataset.filter, true);
   }
 });
});
document.querySelectorAll('[data-filter-tab]').forEach(tab => tab.addEventListener('click', () => openFilterMenu(tab.dataset.filterTab)));
$('#filter-options').addEventListener('click', event => {
 const option = event.target.closest('[data-filter-value]');
 if (!option) return;
 const select = $('#'+openFilter);
 select.value = option.dataset.filterValue;
 closeFilterMenu(true);
 select.dispatchEvent(new Event('change', {bubbles:true}));
});
$('#filter-menu').addEventListener('keydown', event => {
 const option = event.target.closest('[data-filter-value]');
 const tab = event.target.closest('[data-filter-tab]');
 if (!option && !tab) return;
 const controls = [...document.querySelectorAll(option ? '[data-filter-value]' : '[data-filter-tab]')];
 let index = controls.indexOf(option || tab);
 const forward = ['ArrowDown', ...(tab ? ['ArrowRight'] : [])];
 const backward = ['ArrowUp', ...(tab ? ['ArrowLeft'] : [])];
 if (forward.includes(event.key)) index = (index+1)%controls.length;
 else if (backward.includes(event.key)) index = (index-1+controls.length)%controls.length;
 else if (event.key === 'Home') index = 0;
 else if (event.key === 'End') index = controls.length-1;
 else return;
 event.preventDefault();
 if (tab) openFilterMenu(controls[index].dataset.filterTab);
 else controls.forEach((button,i) => button.tabIndex = i === index ? 0 : -1);
 controls[index].focus();
});
$('#filter-backdrop').addEventListener('click', () => closeFilterMenu(true));
$('#filter-backdrop').addEventListener('wheel', event => event.preventDefault(), {passive:false});
$('#filter-menu-close').addEventListener('click', () => closeFilterMenu(true));
document.addEventListener('keydown', event => {
 if (openFilter && event.key === 'Escape') { event.preventDefault(); closeFilterMenu(true); }
});
document.addEventListener('focusin', event => {
 if (openFilter && !event.target.closest('.filter-region')) closeFilterMenu();
});
window.addEventListener('resize', positionFilterMenu);
window.addEventListener('scroll', () => closeFilterMenu(), {passive:true});
const categoryGroups = ArchiveTaxonomy.groups;
const categoryMarks={brand:'badge-check',commerce:'shopping-bag',business:'layout-dashboard',content:'book-open',portfolio:'pen-tool',mobile:'smartphone',interactive:'gamepad-2',components:'blocks',other:'folder-open'};
function categoryMark(id) {
 return `<span class="category-mark category-mark-${id}" aria-hidden="true">${icon(categoryMarks[id]||categoryMarks.other)}</span>`;
}
let scrollFrame = null;
function categoryHref(id,section) {
 const url=new URL(location.href);
 if(id)url.searchParams.set('category',id);else url.searchParams.delete('category');
 url.hash=section?'category-'+section:'';
 return url.href;
}
function isCategoryOverview() {
 return view==='all'&&!$('#search').value.trim()&&!['category','style','color'].some(id=>$('#'+id).value);
}
function renderCategorySections(list) {
 const overview=isCategoryOverview();
 const groups = categoryGroups.map(group => ({...group,items:list.filter(e => e.category === group.name)})).filter(group => group.items.length);
 $('#gallery').classList.toggle('is-overview',overview);
 $('#gallery').innerHTML = groups.map(group => `<section id="category-${group.id}" class="category-section" aria-labelledby="title-${group.id}" tabindex="-1"><header class="category-heading"><p class="eyebrow">${group.label}</p><div class="category-title"><div class="category-wordmark"><h2 id="title-${group.id}">${group.name}</h2>${categoryMark(group.id)}</div><span class="category-count" aria-label="${group.items.length} 个设计">${group.items.length}</span></div><p class="category-description">${group.description}</p></header><div class="gallery category-grid">${(overview?group.items.slice(0,4):group.items).map(card).join('')}</div>${overview?`<div class="category-footer"><span>已收录 ${group.items.length} 个设计</span><a href="${escapeHtml(categoryHref(group.id))}" data-browse-category="${group.id}">${icon('arrow-right')}<span>查看全部${group.name}</span></a></div>`:''}</section>`).join('');
 const selected=categoryGroups.find(group=>group.name===$('#category').value);
 const navigation=$('#category-navigation');
 navigation.hidden=view!=='all'||!selected;
 if(!navigation.hidden)navigation.innerHTML=`<a href="${escapeHtml(categoryHref(null,selected.id))}">${icon('arrow-left')}返回分类总览</a><span>全部设计 / ${selected.name}</span>`;
 const url=new URL(location.href);
 if(selected)url.searchParams.set('category',selected.id);else url.searchParams.delete('category');
 if(url.href!==location.href){try{history.replaceState(history.state,'',url);}catch{/* File previews can restrict history updates. */}}
 return groups;
}
const siteHeader = $('#site-header');
const headerShell = $('.header-shell');
const headerItems=[...siteHeader.children,...siteHeader.querySelectorAll('.navigation button')];
let headerLayout=null;
function measureHeaderNavigation() {
 const floating=siteHeader.classList.contains('is-floating');
 siteHeader.classList.remove('is-linked','is-floating');
 const snapshot=()=>{
  const header=siteHeader.getBoundingClientRect();
  return {width:header.width,height:header.height,items:headerItems.map(item=>{
   const rect=item.getBoundingClientRect();
   const parent=item.parentElement.getBoundingClientRect();
   const style=getComputedStyle(item);
   return {x:rect.left-parent.left,y:rect.top-parent.top,width:rect.width,height:rect.height,font:parseFloat(style.fontSize)};
  })};
 };
 const expanded=snapshot();
 siteHeader.classList.add('is-floating');
 const compact=snapshot();
 siteHeader.classList.toggle('is-floating',floating);
 headerShell.style.height=expanded.height+'px';
 headerLayout={expanded,compact};
 siteHeader.classList.add('is-linked');
}
function setHeaderSearch(open,focus=false) {
 siteHeader.classList.toggle('search-open',open);
 $('#search-toggle').setAttribute('aria-expanded',String(open));
 if(focus)$(open?'#search':'#search-toggle').focus({preventScroll:true});
}
function syncHeaderNavigation() {
 if(!headerLayout)measureHeaderNavigation();
 const {expanded,compact}=headerLayout;
 // Scroll distance drives every frame, so reversing the scroll reverses the morph.
 const progress=Math.max(0,Math.min(1,window.scrollY/240));
 const ease=value=>value*value*(3-2*value);
 const blend=ease(progress);
 const stacked=window.innerWidth<=900;
 const movement=stacked?ease(Math.max(0,(progress-.4)/.6)):blend;
 const searchBlend=stacked?ease(Math.min(1,progress/.4)):blend;
 const mix=(from,to,amount=blend)=>from+(to-from)*amount;
 const floating=progress===1;
 const searchCollapsed=searchBlend===1;
 const wasSearchCollapsed=siteHeader.classList.contains('is-search-collapsed');
 const mobile=window.innerWidth<=600;
 siteHeader.style.setProperty('--nav-progress',blend);
 siteHeader.style.setProperty('--nav-search-progress',searchBlend);
 siteHeader.style.setProperty('--nav-width',mix(expanded.width,compact.width)+'px');
 siteHeader.style.setProperty('--nav-height',mix(expanded.height,compact.height,movement)+'px');
 siteHeader.style.setProperty('--nav-panel-top',(mix(expanded.height,compact.height,movement)+10)+'px');
 siteHeader.style.setProperty('--nav-top',mix(0,mobile?12:18)+'px');
 siteHeader.style.setProperty('--nav-radius',mix(0,mobile?24:34)+'px');
 headerItems.forEach((item,index)=>{
  const from=expanded.items[index],to=compact.items[index];
  for(const key of ['x','y','width','height','font']){
   const amount=item.classList.contains('search')&&['width','height'].includes(key)?searchBlend:movement;
   item.style.setProperty('--nav-'+key,mix(from[key],to[key],amount)+'px');
  }
 });
 siteHeader.classList.toggle('is-floating',floating);
 siteHeader.classList.toggle('is-search-collapsed',searchCollapsed);
 if(searchCollapsed&&!wasSearchCollapsed&&document.activeElement===$('#search'))setHeaderSearch(true);
 if(!searchCollapsed&&wasSearchCollapsed)setHeaderSearch(false);
 $('#scroll-tools').hidden=window.scrollY<=240;
}
$('#search-toggle').addEventListener('click',()=>setHeaderSearch(!siteHeader.classList.contains('search-open'),true));
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&siteHeader.classList.contains('search-open')){
  event.preventDefault();setHeaderSearch(false,true);
 }
});
document.addEventListener('pointerdown',event=>{
 if(siteHeader.classList.contains('search-open')&&!siteHeader.contains(event.target))setHeaderSearch(false);
});
function scrollBehavior() { return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'; }
function backToTop() {
 $('.brand').focus({preventScroll:true});
 window.scrollTo({top:0,behavior:scrollBehavior()});
}
$('#back-to-top').addEventListener('click', backToTop);
window.addEventListener('scroll', () => {
 if (scrollFrame !== null) return;
 scrollFrame = requestAnimationFrame(() => { scrollFrame = null; syncHeaderNavigation(); });
}, {passive:true});
window.addEventListener('resize', () => {
 measureHeaderNavigation();
 syncHeaderNavigation();
});
function render(){
 const query=$('#search').value.trim().toLocaleLowerCase();
 const filters=['category','style','color'];
 document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
 $('#favorites').setAttribute('aria-pressed',String(view==='favorites'));
 $('#favorite-count').textContent=saved.favorites.filter(id=>entries().some(e=>e.id===id)).length;
 const isNotes=view==='notes';if(isNotes)closeFilterMenu();$('.filter-region').hidden=isNotes;$('#gallery').hidden=isNotes;$('#notes').hidden=!isNotes;$('#context-label').textContent=isNotes?'观察 / 方法 / 取舍':view==='favorites'?'我的灵感收藏':'原创方案 / 灵感参考';$('.density').hidden=isNotes;
 const titles={all:'设计资料库',own:'我的方案',reference:'灵感参考',notes:'风格笔记',favorites:'我的收藏'};$('#page-title').textContent=titles[view];
 let list=filteredEntries();
 if($('#sort').value==='recent')list.sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));
 if($('#sort').value==='name')list.sort((a,b)=>a.title.localeCompare(b.title,'zh-CN'));
 const notes=allNotes().filter(n=>!query||[n.title,n.summary,...n.sections.flat()].join(' ').toLocaleLowerCase().includes(query));
 const n=isNotes?notes.length:list.length;$('#result-count').textContent=n;$('#bottom-count').textContent=`${n} ${isNotes?'篇笔记':'个设计'}，持续收录中`;
 renderCategorySections(list);
 $('#notes').innerHTML=notes.map((note,i)=>`<button class="note-row" data-note="${note.id}"><span class="note-index">0${i+1}</span><div><h2>${escapeHtml(note.title)}</h2><p>${escapeHtml(note.summary)}</p></div><time>${note.date}</time>${icon('arrow-up-right')}</button>`).join('');
 $('#empty').hidden=n>0;$('#empty-title').textContent=view==='favorites'&&!query?'还没有收藏的设计':'没有找到相关'+(isNotes?'笔记':'设计');
 const active=filters.filter(f=>$('#'+f).value);$('#filter-count').textContent=active.length+(query?1:0);$('#active-filters').hidden=isNotes||(!active.length&&!query);
 $('#active-filters').innerHTML=active.map(f=>`<button data-clear="${f}">${escapeHtml($('#'+f).selectedOptions[0].textContent)}${icon('x')}</button>`).join('')+(query?`<button data-clear="search">${escapeHtml(query)}${icon('x')}</button>`:'');syncHeaderNavigation();syncFilterControls();hydrate();document.dispatchEvent(new Event('archive:changed'));
}
function reset(){closeFilterMenu();['search','category','style','color'].forEach(id=>$('#'+id).value='');$('#sort').value='curated';render();}
function showDialog(id){const d=$('#'+id);if(!d.open)d.showModal();}
function openDetail(e){
 detailEntry=e;const active=saved.favorites.includes(e.id), personal=e.id.startsWith('user-');
 const image=`<div class="detail-visual"><a class="detail-image-link" href="${escapeHtml(e.image)}" target="_blank" rel="noopener" title="查看原尺寸图片"><img class="detail-image" id="detail-image" src="${escapeHtml(e.image)}" alt="${escapeHtml(e.title)} 完整设计预览"></a>${e.alternate?`<div class="image-variants" role="group" aria-label="方案身份"><button class="active" data-image="${escapeHtml(e.image)}" aria-pressed="true">${e.id==='campus'||e.id==='academic'?'师生端':'管理端'}</button><button data-image="${escapeHtml(e.alternate)}" aria-pressed="false">${e.id==='campus'||e.id==='academic'?'管理端':'师生端'}</button></div>`:''}</div>`;
 $('#detail-content').innerHTML=`<div class="detail-main">${image}<div class="detail-copy"><p class="eyebrow">${e.kind==='own'?'MY DESIGN / 原创方案':'INSPIRATION / 外部参考'}</p><h2 id="detail-title">${escapeHtml(e.title)}</h2><div class="detail-tags">${[e.category,e.style,...e.tags].map(t=>`<span>${escapeHtml(t)}</span>`).join('')}</div><p class="detail-summary">${escapeHtml(e.summary||'尚未填写设计笔记。')}</p>${e.lessons?`<h3>值得学习</h3><ul>${e.lessons.map(t=>`<li>${escapeHtml(t)}</li>`).join('')}</ul>`:''}${e.award?`<h3>${escapeHtml(e.award)}</h3><p class="detail-provenance">SOTD 综合评分 ${e.score} / 10<br>奖项与评分来自 Awwwards 官方资料。</p>`:''}<div class="detail-links">${e.preview?`<a class="primary" href="${e.preview}" target="_blank" rel="noopener">${icon('external-link')}${e.id==='academic'?'打开交互方案':'打开三套方案合集'}</a>`:''}${safeUrl(e.source)?`<a class="outline" href="${escapeHtml(safeUrl(e.source))}" target="_blank" rel="noopener">${icon('arrow-up-right')}查看来源</a>`:''}<button class="${e.preview?'outline':'primary'}" data-save="${e.id}" aria-pressed="${active}">${icon('bookmark')}${active?'已收藏':'收藏设计'}</button></div><p class="detail-provenance">${escapeHtml(e.provenance)}<br>收录于 ${e.date}</p>${personal?`<div class="detail-user-tools"><button class="text-button" data-edit="${e.id}">${icon('pencil')}编辑</button><button class="text-button" data-remove="${e.id}">${icon('trash-2')}删除</button></div>`:''}</div></div>`;hydrate();showDialog('detail');
}
function openNote(id){const n=allNotes().find(x=>x.id===id);if(!n)return;detailEntry=null;$('#detail-content').innerHTML=`<article class="note-detail"><p class="eyebrow">STYLE NOTES / ${n.date}</p><h2 id="detail-title">${escapeHtml(n.title)}</h2><p>${escapeHtml(n.summary)}</p>${n.sections.map(([h,p])=>`<h3>${escapeHtml(h)}</h3><p>${escapeHtml(p)}</p>`).join('')}<p class="detail-provenance">${n.personal?'小签文件分析，经收录者确认。':'原有分析的节选，完整资料见 design.md。'}</p>${n.personal?`<button class="text-button" data-download-note="${n.id}">${icon('download')}下载这份分析</button>`:'<a href="assets/design.md" download="design.md">'+icon('file-text')+'下载完整设计笔记</a>'}${n.source?`<br><a href="${escapeHtml(safeUrl(n.source))}" target="_blank" rel="noopener">${icon('arrow-up-right')}原始来源</a>`:''}</article>`;hydrate();showDialog('detail');}
function downloadNote(id){const n=allNotes().find(x=>x.id===id);if(!n)return;const text='# '+n.title+'\n\n分析日期：'+n.date+'\n来源 URL：'+(n.source||'未提供')+'\n\n'+n.sections.map(([title,content])=>'## '+title+'\n\n'+content).join('\n\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/markdown;charset=utf-8'}));a.download=n.title.replace(/[<>:"/\\|?*]/g,'-')+'.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
let editorDraft=null;
function openEditor(id){editorDraft=null;editing=id||null;pendingImage='';imageVersion++;$('#entry-form').reset();$('#entry-form button[type=submit]').disabled=false;$('#form-error').textContent='';$('#upload-preview').hidden=true;$('#upload-label').textContent='选择设计预览图';$('#editor-title').textContent=id?'编辑设计':'收录设计';if(id){const e=saved.entries.find(e=>e.id===id);pendingImage=e.image;['title','kind','category','style','color'].forEach(k=>$('#entry-'+k).value=e[k]);$('#entry-url').value=e.source;$('#entry-tags').value=e.tags.join(', ');$('#entry-note').value=e.summary;$('#upload-preview').src=e.image;$('#upload-preview').hidden=false;}showDialog('editor');}
function openAgentDraft(draft){
 openEditor();editorDraft=draft;pendingImage=draft.image;
 $('#editor-title').textContent='确认收录 · 小签草稿';
 ['title','kind','category','style','color'].forEach(k=>$('#entry-'+k).value=draft[k]);
 $('#entry-url').value=draft.source;$('#entry-tags').value=draft.tags.join(', ');$('#entry-note').value=draft.summary;
 $('#upload-preview').src=draft.image;$('#upload-preview').hidden=false;
}
async function readImage(file){
 if(!file)return;if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>8*1024*1024)throw new Error('请选择不超过 8 MB 的 PNG、JPG 或 WEBP 图片。');
 const url=URL.createObjectURL(file);try{const img=new Image();img.src=url;await img.decode();const scale=Math.min(1,1400/Math.max(img.width,img.height));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/jpeg',.85);}finally{URL.revokeObjectURL(url);}}
$('#entry-image').addEventListener('change',async event=>{const version=++imageVersion;$('#form-error').textContent='';$('#entry-form button[type=submit]').disabled=true;try{const result=await readImage(event.target.files[0]);if(version!==imageVersion)return;if(result){pendingImage=result;$('#upload-preview').src=result;$('#upload-preview').hidden=false;}}catch(error){if(version===imageVersion)$('#form-error').textContent=error.message;}finally{if(version===imageVersion)$('#entry-form button[type=submit]').disabled=false;}});
$('#entry-form').addEventListener('submit',event=>{
 event.preventDefault();if(!pendingImage){$('#form-error').textContent='请先选择设计预览图。';return;}
 const data={id:editing||editorDraft?.id||'user-'+crypto.randomUUID(),title:$('#entry-title').value.trim(),image:pendingImage,source:$('#entry-url').value.trim(),tags:$('#entry-tags').value.split(/[,，]/).map(t=>t.trim()).filter(Boolean),summary:$('#entry-note').value.trim(),date:editing?saved.entries.find(e=>e.id===editing).date:new Date().toLocaleDateString('en-CA')};
 const analysis=editorDraft?.analysis||(editing&&saved.entries.find(e=>e.id===editing)?.analysis);if(analysis)data.analysis=analysis;
 ['kind','category','style','color'].forEach(k=>data[k]=$('#entry-'+k).value);
 if(!validEntry(data)){$('#form-error').textContent='请检查名称、来源网址与标签（最多 12 个，每个不超过 40 字）。';return;}
 const e=normalizeEntry(data),next=saved.entries.some(x=>x.id===e.id)?saved.entries.map(x=>x.id===e.id?e:x):[...saved.entries,e];
 if(persist({...saved,entries:next})){$('#editor').close();view=e.kind;reset();if($('#detail').open)openDetail(e);toast(editing?'设计已更新':'设计已收录');if(editorDraft)document.dispatchEvent(new CustomEvent('archive:draft-saved',{detail:{id:editorDraft.id,entry:e}}));editorDraft=null;}
});
document.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b)return;
 if(b.dataset.view){view=b.dataset.view;reset();}
 if(b.dataset.detail){const e=entries().find(x=>x.id===b.dataset.detail);if(e)openDetail(e);}
 if(b.dataset.save)favorite(b.dataset.save);
 if(b.dataset.note)openNote(b.dataset.note);
 if(b.dataset.downloadNote)downloadNote(b.dataset.downloadNote);
 if(b.dataset.close){$('#'+b.dataset.close).close();if(b.dataset.close==='editor'){imageVersion++;$('#entry-form button[type=submit]').disabled=false;}}
 if(b.dataset.clear){$('#'+b.dataset.clear).value='';render();}
 if(b.dataset.image){$('#detail-image').src=b.dataset.image;$('.detail-image-link').href=b.dataset.image;document.querySelectorAll('[data-image]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});}
 if(b.dataset.edit)openEditor(b.dataset.edit);
 if(b.dataset.remove){pendingDelete=b.dataset.remove;showDialog('remove-dialog');}
});
$('#confirm-remove').onclick=()=>{const next={entries:saved.entries.filter(e=>e.id!==pendingDelete),favorites:saved.favorites.filter(id=>id!==pendingDelete)};if(persist(next)){$('#remove-dialog').close();$('#detail').close();render();toast('设计已删除');}};
$('#favorites').onclick=()=>{view=view==='favorites'?'all':'favorites';reset();};
$('#add').onclick=()=>openEditor();$('#reset').onclick=reset;$('#empty-reset').onclick=()=>{view='all';reset();};
$('#search').oninput=render;['category','style','color','sort'].forEach(id=>$('#'+id).onchange=render);
['comfortable','compact'].forEach(id=>$('#'+id).onclick=()=>{$('#gallery').classList.toggle('compact',id==='compact');['comfortable','compact'].forEach(v=>{$('#'+v).classList.toggle('selected',v===id);$('#'+v).setAttribute('aria-pressed',String(v===id));});});
$('#export').onclick=()=>{const blob=new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),...saved},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ui-archive-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('资料库备份已导出');};
$('#import').onclick=()=>$('#import-file').click();
$('#import-file').onchange=async event=>{const file=event.target.files[0];if(!file)return;try{if(file.size>20*1024*1024)throw new Error('备份文件超过 20 MB。');const data=JSON.parse(await file.text());if(data.version!==1||!Array.isArray(data.entries)||!data.entries.every(validEntry)||!Array.isArray(data.favorites)||!data.favorites.every(x=>typeof x==='string'))throw new Error('无法识别这个资料库备份。');const merged=new Map(saved.entries.map(e=>[e.id,e]));data.entries.forEach(e=>merged.set(e.id,normalizeEntry(e)));if(persist({entries:[...merged.values()],favorites:[...new Set([...saved.favorites,...data.favorites])]})){render();toast('备份已合并到资料库');}}catch(error){toast(error instanceof SyntaxError?'备份不是有效的 JSON 文件。':error.message);}finally{event.target.value='';}};
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',event=>{if(event.target===d){const r=d.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)d.close();}}));

const initialCategory=categoryGroups.find(group=>group.id===new URL(location.href).searchParams.get('category'));
if(initialCategory)$('#category').value=initialCategory.name;
render();
