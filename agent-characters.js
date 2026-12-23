'use strict';
window.AgentCharacters = (() => {
  const key = 'ui-archive-agent-v1';
  const characters = [
    {id:'bookmark',name:'小签',label:'BOOKMARK',description:'折角书签，收藏你的灵感。',trait:'亲切 / 轻巧 / 归档',recommended:true},
    {id:'ink',name:'墨团',label:'INK BLOCK',description:'一块墨色，藏着一点俏皮。',trait:'简洁 / 软萌 / 图形'},
    {id:'swatch',name:'小色',label:'COLOR SWATCH',description:'把配色灵感装进小小色卡。',trait:'活泼 / 多彩 / 设计'},
    {id:'pointer',name:'小标',label:'POINTER',description:'挥挥小手，找到心动的界面。',trait:'机灵 / 互动 / 探索'}
  ];
  function find(id) { return characters.find(item => item.id === id); }
  function current() {
    const requested = find(new URLSearchParams(location.search).get('agent'));
    if (requested) {
      save(requested.id);
      const url = new URL(location.href);
      url.searchParams.delete('agent');
      try { history.replaceState(null,'',url.href); } catch { /* Some file URL contexts restrict history changes. */ }
      return requested;
    }
    try { return find(localStorage.getItem(key)) || characters[0]; }
    catch { return characters[0]; }
  }
  function save(id) {
    const character = find(id);
    if (!character) return null;
    try { localStorage.setItem(key,id); } catch { /* The current page still supports switching when storage is unavailable. */ }
    return character;
  }
  function image(id) { return 'assets/agents/'+id+'.svg'; }
  function options(selected) {
    return characters.map(item => `<button class="character-option" data-character="${item.id}" aria-pressed="${item.id === selected}"><img src="${image(item.id)}" alt="${item.name}形象" width="160" height="180"><span class="character-name">${item.name}</span><span class="character-description">${item.trait}</span><span class="character-selection">${item.id === selected ? '当前形象' : '选择形象'}</span></button>`).join('');
  }
  return {characters,current,save,image,options,confirmed:characters[0]};
})();
