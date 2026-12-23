(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.ArchiveTaxonomy=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const groups=[
    {id:'brand',name:'品牌官网',label:'BRAND & IDENTITY',description:'企业 · 品牌 · 工作室'},
    {id:'commerce',name:'产品电商',label:'PRODUCT & COMMERCE',description:'产品展示 · 商城 · 购买体验'},
    {id:'business',name:'业务系统',label:'TOOLS & WORKSPACE',description:'管理后台 · SaaS · 数据与工作台'},
    {id:'content',name:'内容资讯',label:'CONTENT & EDITORIAL',description:'博客 · 知识库 · 媒体与社区'},
    {id:'portfolio',name:'作品集',label:'PORTFOLIO & PERSONAL',description:'个人主页 · 创作展示 · 项目案例'},
    {id:'mobile',name:'移动应用',label:'MOBILE & APP',description:'App · 小程序 · 移动端体验'},
    {id:'interactive',name:'互动体验',label:'PLAY & INTERACTION',description:'游戏 · 实验交互 · 沉浸场景'},
    {id:'components',name:'组件设计',label:'COMPONENTS & SYSTEMS',description:'表单 · 导航 · 组件与设计系统'},
    {id:'other',name:'未分类',label:'EXPLORING',description:'暂存灵感 · 待整理设计'}
  ];
  const legacy={'校园系统':'业务系统','品牌网站':'品牌官网','个人空间':'内容资讯'};
  function category(value){return legacy[value]||value;}
  function migrate(entry){
    const tags=Array.isArray(entry.tags)?[...entry.tags]:[];
    if(entry.category==='校园系统'&&!tags.includes('校园'))tags.length<12?tags.push('校园'):null;
    return {...entry,category:category(entry.category),tags};
  }
  return {groups,categories:groups.map(g=>g.name),category,migrate};
});
