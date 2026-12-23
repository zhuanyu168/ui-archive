(function(root,factory){
  const api=factory(typeof module==='object'&&module.exports?require('./agent-core.js'):UIAgent);
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.AgentFiles=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(core){
  'use strict';
  const text=(value,max)=>typeof value==='string'&&value.length<=max;
  const list=(value,max,count=8)=>Array.isArray(value)&&value.length<=count&&value.every(v=>text(v,max)&&v.trim());
  function validFile(file){
    if(!file||!text(file.name,180)||!file.name.trim())return false;
    if(file.type==='document')return text(file.content,20000)&&file.content.trim().length>0;
    return ['image','pdf'].includes(file.type)&&text(file.content,2400000)&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(file.content)&&(file.type!=='pdf'||(text(file.text,20000)&&Number.isInteger(file.pages)&&file.pages>0&&file.pages<=8));
  }
  function validDraft(draft){
    return draft&&text(draft.title,80)&&draft.title.trim()&&['category','style','color'].every(key=>core.enums[key].includes(draft[key]))&&list(draft.tags,40,12)&&list(draft.observations,400)&&draft.observations.length>0&&list(draft.recommendations,400)&&list(draft.uncertainties,400)&&text(draft.source,500)&&(!draft.source||/^https?:\/\//.test(draft.source))&&note(draft).length<=3800;
  }
  function validAnalysis(a){
    return a&&text(a.filename,180)&&['image','document','pdf'].includes(a.type)&&text(a.date,10)&&/^\d{4}-\d{2}-\d{2}$/.test(a.date)&&list(a.observations,400)&&a.observations.length>0&&list(a.recommendations,400)&&list(a.uncertainties,400);
  }
  function note(draft){
    return [['观察 / 文件依据',draft.observations],['设计建议',draft.recommendations],['待确认',draft.uncertainties]].filter(([,values])=>values.length).map(([title,values])=>title+'\n'+values.map(v=>'• '+v).join('\n')).join('\n\n');
  }
  return {validFile,validDraft,validAnalysis,note};
});
