(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.UIAgent = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const taxonomy=typeof module==='object'&&module.exports?require('./archive-taxonomy.js'):ArchiveTaxonomy;
  const enums = {
    category:taxonomy.categories,
    style:['简约排版','沉浸式 3D','业务工作台','轻盈清新','插画趣味','编辑风格'],
    color:['neutral','blue','green','warm','multi'], kind:['own','reference']
  };
  const colors = {neutral:'黑白灰',blue:'蓝色',green:'绿色',warm:'暖色',multi:'多彩'};
  const aliases = {
    category:{'业务系统':['业务系统','校园','教务','会议室','会议预约','学校','师生','预约审批','后台','管理系统','saas','crm','数据看板'],'品牌官网':['品牌网站','品牌官网','企业官网','工作室'],'产品电商':['电商','商城','商品','产品网站','产品展示','购物'],'互动体验':['互动体验','游戏','交互体验'],'作品集':['作品集','个人网站','个人主页'],'内容资讯':['内容资讯','个人空间','个人博客','博客','知识库','新闻','社区'],'移动应用':['移动应用','app','小程序'],'组件设计':['组件设计','设计系统','表单组件','导航组件'],'未分类':['未分类']},
    style:{'简约排版':['简约','极简','简洁','克制排版'],'沉浸式 3D':['3d','三维','沉浸式'],'业务工作台':['工作台','业务系统','后台','管理系统'],'轻盈清新':['清新','清爽','轻盈'],'插画趣味':['插画','趣味','卡通'],'编辑风格':['编辑风格','杂志','阅读排版']},
    color:{neutral:['黑白','中性','灰色'],blue:['蓝色','蓝白','蓝调'],green:['绿色','青绿','绿白'],warm:['暖色','温暖配色','桃色'],multi:['多彩','彩色','粉彩']},
    kind:{own:['我的方案','原创','自己的设计','自己的方案'],reference:['参考','灵感参考','外部作品']}
  };
  const keywords = ['预约','审批','日程','待办','房间','设备','通知','月历','留白','阅读','目录','检索','赛车','头盔','车辆','摄像头','产品','购买','配色','排版','动效','游戏','3d'];
  const unknownTerms = ['暗色','深色','浅色','粉色','红色','紫色','蓝白','绿白','无障碍','响应式','高性能'];
  const clone = value => JSON.parse(JSON.stringify(value));
  function empty() {
    return {category:{values:[],hard:false},style:{values:[],hard:false},color:{values:[],hard:false},kind:{values:[],hard:false},favoritesOnly:false,scope:'all',keywords:[],exclude:{category:[],style:[],color:[],terms:[]},unknown:[]};
  }
  function strings(value,max=20) {return Array.isArray(value) && value.length<=max && value.every(v=>typeof v==='string'&&v.length>0&&v.length<=80);}
  function validConstraints(c) {
    return c && Object.keys(enums).every(key=>c[key] && typeof c[key].hard==='boolean' && strings(c[key].values) && c[key].values.every(v=>enums[key].includes(v))) && typeof c.favoritesOnly==='boolean' && ['all','current'].includes(c.scope) && strings(c.keywords) && c.exclude && ['category','style','color'].every(key=>strings(c.exclude[key])&&c.exclude[key].every(v=>enums[key].includes(v))) && strings(c.exclude.terms) && Array.isArray(c.unknown) && c.unknown.length<=20 && c.unknown.every(v=>v&&typeof v.term==='string'&&v.term.length>0&&v.term.length<=80&&typeof v.hard==='boolean'&&typeof v.exclude==='boolean');
  }
  function validIntent(value) {
    return value && ['search','more','explore','compare','explain','chat'].includes(value.action) && typeof value.reset==='boolean' && validConstraints(value.constraints) && typeof value.question==='string' && value.question.length<=300;
  }
  function emptyBrief() {return {project:'',audience:'',goal:'',preferences:[],avoid:[]};}
  function validBrief(value) {return value&&['project','audience','goal'].every(key=>typeof value[key]==='string'&&value[key].length<=600)&&['preferences','avoid'].every(key=>strings(value[key],8));}
  function validPlan(value,ids=[]) {
    return value&&validIntent(value.intent)&&(value.reply===undefined||(typeof value.reply==='string'&&value.reply.length<=4000))&&(value.intent.action!=='chat'||Boolean(value.reply?.trim()))&&(value.followUps===undefined||strings(value.followUps,3))&&(value.targetIds===undefined||(strings(value.targetIds,3)&&new Set(value.targetIds).size===value.targetIds.length&&value.targetIds.every(id=>ids.includes(id))))&&(value.brief===undefined||validBrief(value.brief));
  }
  function validRecommendation(value,ids) {
    return value&&typeof value.reply==='string'&&value.reply.trim()&&value.reply.length<=4000&&Array.isArray(value.recommendations)&&value.recommendations.length===ids.length&&new Set(value.recommendations.map(r=>r?.entryId)).size===ids.length&&value.recommendations.every(r=>r&&ids.includes(r.entryId)&&typeof r.reason==='string'&&r.reason.trim()&&r.reason.length<=800)&&(value.followUps===undefined||strings(value.followUps,3));
  }
  function prefix(text,index) {return text.slice(0,index).split(/[,，。;；]|但是|不过|然后/).at(-1).slice(-14);}
  function isNegative(before) {return /(?:不要|不想要|排除|避开|不喜欢|不能有|非)[^，。;；]*$/.test(before) && !/(?:只要|只看|换成|改成|也可以)[^，。;；]*$/.test(before.split(/不要|排除|避开/).at(-1));}
  function parse(text,previous=empty(),vocabulary=[]) {
    text = text.trim().toLowerCase();
    const reset = /重新(?:找|推荐|搜索)|换个(?:用途|项目)|新需求/.test(text);
    const c = clone(reset ? empty() : previous);
    let action = /比较|对比|哪个好|选哪/.test(text) ? 'compare' : /为什么|推荐理由|借鉴|怎么设计|解释/.test(text) ? 'explain' : /换一批|换一组|更多|其他方案/.test(text) ? 'more' : /直接推荐|随便推荐|先看看/.test(text) ? 'explore' : 'search';
    if (/允许其他色彩|不限(?:颜色|色彩)|取消(?:颜色|色彩)限制/.test(text)) {c.color={values:[],hard:false};c.exclude.color=[];c.unknown=c.unknown.filter(v=>!/(?:色|蓝白|绿白)$/.test(v.term));}
    if (/允许其他风格|不限风格/.test(text)) {c.style={values:[],hard:false};c.exclude.style=[];}
    if (/扩大到全部|全部资料库|不限(?:范围|归属)|取消收藏限制/.test(text)) {c.scope='all';c.favoritesOnly=false;c.kind={values:[],hard:false};}
    if (/只看当前筛选|当前筛选|当前结果/.test(text)) c.scope='current';
    if (/收藏/.test(text)) c.favoritesOnly=!/不限收藏|不要只看收藏|取消收藏限制|不只看收藏/.test(text);
    let changed = reset;
    for (const key of Object.keys(aliases)) {
      const positive = [], negative = [];
      let hard = false;
      for (const [value,words] of Object.entries(aliases[key])) {
        for (const word of words) {
          let index=text.indexOf(word);
          while(index>=0){
            const before = prefix(text,index);
            if (isNegative(before)) negative.push(value);
            else {positive.push(value);hard ||= /只要|只看|必须|一定要|仅限|仅要/.test(before)||((key==='category'||key==='kind')&&!/最好|偏好|也可以|可以参考/.test(before));}
            index=text.indexOf(word,index+word.length);
          }
        }
      }
      const pos=[...new Set(positive)], neg=[...new Set(negative)];
      if (pos.length) {
        const additive=/也可以|或者|也接受/.test(text);
        if(key==='color'){
          const specific=['粉色','红色','紫色','蓝白','绿白'];
          c.unknown=additive?c.unknown.map(v=>specific.includes(v.term)&&!v.exclude?{...v,hard:false}:v):c.unknown.filter(v=>v.exclude||!specific.includes(v.term));
        }
        c[key]={values:additive?[...new Set([...c[key].values,...pos])]:pos,hard:hard || (additive&&c[key].hard)};
        changed=true;
      }
      if (neg.length && key!=='kind') {c.exclude[key]=[...new Set([...c.exclude[key],...neg])];changed=true;}
    }
    const foundTerms = [...new Set([...keywords,...vocabulary.filter(v=>typeof v==='string'&&v.length>=2&&v.length<=40).map(v=>v.toLowerCase())])].filter(word=>text.includes(word));
    const terms=foundTerms.filter(word=>!foundTerms.some(other=>other!==word&&other.includes(word)));
    const positives=[];
    for (const word of terms) {
      if (isNegative(prefix(text,text.indexOf(word)))) c.exclude.terms=[...new Set([...c.exclude.terms,word])];
      else positives.push(word);
    }
    if (positives.length) {c.keywords=[...new Set([...c.keywords,...positives])].slice(-20);changed=true;}
    for (const term of unknownTerms) {
      const index=text.indexOf(term);
      if (index<0) continue;
      const before=prefix(text,index), exclude=isNegative(before), hard=exclude||/只要|必须|一定要|仅限/.test(before);
      if(['粉色','红色','紫色'].includes(term)&&!exclude){
        const additive=/也可以|或者|也接受/.test(text);
        if(additive)c.color.hard=false;
        else {c.color={values:[],hard:false};c.unknown=c.unknown.filter(v=>v.exclude||!['粉色','红色','紫色','蓝白','绿白'].includes(v.term));}
      }
      c.unknown=c.unknown.filter(v=>v.term!==term);
      c.unknown.push({term,hard,exclude});changed=true;
    }
    if (/换成|改成/.test(text) && !/不要|排除/.test(text)) {
      for (const key of ['style','color']) if (c[key].values.length && Object.values(aliases[key]).flat().some(w=>text.includes(w))) c.exclude[key]=c.exclude[key].filter(v=>!c[key].values.includes(v));
    }
    const conflicts=['category','style','color'].filter(key=>c[key].hard&&c[key].values.every(v=>c.exclude[key].includes(v))&&c[key].values.length);
    const meaningful=Object.keys(enums).some(key=>c[key].values.length)||c.keywords.length||c.favoritesOnly||c.scope==='current'||Object.values(c.exclude).some(v=>v.length)||c.unknown.length;
    let question = conflicts.length ? '必须条件和排除条件冲突了。你希望保留哪一项？' : '';
    if (!question && action==='search' && !meaningful) question='你想为哪种网站找 UI？';
    if (!question && action==='search' && !changed && !/不限|全部|收藏|当前|取消|允许/.test(text)) question='这条需求在基础检索中还不能确定。你更关注用途、风格还是色彩？';
    return {action,reset,constraints:c,question};
  }
  function textOf(entry) {return [entry.title,entry.category,entry.style,colors[entry.color],...(entry.tags||[]),entry.summary,...(entry.lessons||[])].join(' ').toLowerCase();}
  function unknownEvidence(entry,condition) {
    const text=textOf(entry);
    if (['暗色','深色','浅色'].includes(condition.term)) {
      const dark=/暗色|深色|深灰|石墨灰|近黑|黑色导航/.test(text);
      const light=/浅色|蓝白|白色页头|近白/.test(text);
      if (condition.exclude) return dark ? false : light ? true : null;
      return condition.term==='浅色' ? (light?true:dark?false:null) : (dark?true:light?false:null);
    }
    const found=text.includes(condition.term);
    return found ? !condition.exclude : null;
  }
  function evaluate(entry,c) {
    const evidence=[], gaps=[], text=textOf(entry);
    let score=0, eligible=true;
    for (const key of Object.keys(enums)) {
      const rule=c[key];
      if (c.exclude[key]?.includes(entry[key])) eligible=false;
      if (!rule.values.length) continue;
      if (rule.values.includes(entry[key])) {
        score+=key==='category'||key==='style'?4:key==='color'?2:0;
        evidence.push((key==='category'?'分类':key==='style'?'风格':key==='color'?'主要色彩':'归属')+'：'+(key==='color'?colors[entry[key]]:key==='kind'?(entry.kind==='own'?'原创方案':'灵感参考'):entry[key]));
      } else {if(rule.hard)eligible=false;gaps.push('未满足'+(key==='category'?'分类':key==='style'?'风格':key==='color'?'色彩':'归属')+'偏好');}
    }
    let hits=0;
    for (const keyword of c.keywords) {
      if (text.includes(keyword)) {if(hits<3)score++;hits++;evidence.push('资料包含“'+keyword+'”');}
      else gaps.push('未记录“'+keyword+'”');
    }
    if (c.exclude.terms.some(term=>text.includes(term))) eligible=false;
    for (const condition of c.unknown) {
      const match=unknownEvidence(entry,condition);
      if (match===true) evidence.push('笔记支持'+(condition.exclude?'排除':'偏好')+'“'+condition.term+'”');
      else {gaps.push(match===null?'资料未说明“'+condition.term+'”':'不符合“'+condition.term+'”');if(condition.hard)eligible=false;}
    }
    return {entry,score,evidence:[...new Set(evidence)],gaps:[...new Set(gaps)],eligible};
  }
  function rank(list,c,{favorites=[],currentIds=null,seen=[],explore=false}={}) {
    const scoped=list.filter(e=>(!c.favoritesOnly||favorites.includes(e.id))&&(c.scope!=='current'||currentIds?.includes(e.id)));
    const evaluated=scoped.map(e=>evaluate(e,c)).filter(r=>r.eligible);
    const rangeOnly=!c.keywords.length&&!['category','style','color'].some(key=>c[key].values.length);
    const meaningful=evaluated.filter(r=>explore||r.score>0||(rangeOnly&&(c.favoritesOnly||c.scope==='current'||c.kind.values.length||Object.values(c.exclude).some(v=>v.length)||c.unknown.length)));
    return {items:meaningful.filter(r=>!seen.includes(r.entry.id)).sort((a,b)=>b.score-a.score).slice(0,3),total:meaningful.length,eligible:evaluated.length,scoped:scoped.length};
  }
  function describe(c) {
    const parts=[];
    for (const key of Object.keys(enums)) if(c[key].values.length) parts.push((c[key].hard?'仅限':'偏好')+' '+c[key].values.map(v=>key==='color'?colors[v]:key==='kind'?(v==='own'?'原创方案':'灵感参考'):v).join(' / '));
    if(c.favoritesOnly)parts.push('我的收藏');
    if(c.scope==='current')parts.push('当前筛选');
    for(const key of ['category','style','color','terms'])if(c.exclude[key].length)parts.push('排除 '+c.exclude[key].map(v=>colors[v]||v).join(' / '));
    for(const v of c.unknown)parts.push((v.exclude?'排除':v.hard?'必须':'偏好')+' '+v.term);
    return parts.join('；')||'探索参考';
  }
  function resolve(text,list,last=[]) {
    const ids=[];
    const lower=text.toLowerCase();
    const names=list.map(e=>e.title.split('·')[0].trim().toLowerCase());
    for(const e of list) {
      const short=e.title.split('·').at(-1).trim();
      const name=e.title.split('·')[0].trim().toLowerCase();
      const uniqueName=name.length>=3&&names.filter(n=>n===name).length===1;
      if(lower.includes(e.title.toLowerCase())||(short.length>=3&&lower.includes(short.toLowerCase()))||(uniqueName&&lower.includes(name)))ids.push(e.id);
    }
    const positions={一:0,二:1,三:2,'1':0,'2':1,'3':2};
    for(const match of text.matchAll(/第([一二三123])(?:个|套|项)?/g))if(last[positions[match[1]]])ids.push(last[positions[match[1]]]);
    return [...new Set(ids)];
  }
  function project(entry) {
    return {id:entry.id,title:entry.title,category:entry.category,style:entry.style,color:entry.color,tags:entry.tags||[],summary:entry.summary||'',lessons:entry.lessons||[],provenance:entry.provenance||''};
  }
  return {enums,colors,empty,emptyBrief,parse,rank,evaluate,describe,resolve,project,validConstraints,validIntent,validBrief,validPlan,validRecommendation};
});
