'use strict';
(() => {
  const node=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;};
  function inline(parent,tokens=[]) {
    for(const token of tokens) {
      let child;
      if(['strong','em','del'].includes(token.type)){child=node(token.type);inline(child,token.tokens);}
      else if(token.type==='codespan')child=node('code',token.text);
      else if(token.type==='br')child=node('br');
      else if(token.type==='link'){
        let url;try{url=new URL(token.href);}catch{}
        child=node(url&&['https:','http:'].includes(url.protocol)?'a':'span');
        if(child.tagName==='A'){child.href=url.href;child.target='_blank';child.rel='noopener noreferrer';}
        inline(child,token.tokens);
      }
      else if(token.type==='image')child=node('span',token.text||'');
      else if(token.tokens){child=node('span');inline(child,token.tokens);}
      else child=document.createTextNode(token.text??token.raw??'');
      parent.append(child);
    }
  }
  // Render only known Markdown tokens through DOM APIs; raw HTML remains text.
  function blocks(parent,tokens) {
    for(const token of tokens) {
      let child;
      if(token.type==='space')continue;
      if(token.type==='heading'){child=node('h'+Math.min(4,Math.max(3,token.depth)));inline(child,token.tokens);}
      else if(['paragraph','text'].includes(token.type)){child=node('p');inline(child,token.tokens||[{text:token.text}]);}
      else if(token.type==='list'){
        child=node(token.ordered?'ol':'ul');if(token.ordered)child.start=token.start;
        for(const item of token.items){const li=node('li');blocks(li,item.tokens);child.append(li);}
      }
      else if(token.type==='blockquote'){child=node('blockquote');blocks(child,token.tokens);}
      else if(token.type==='code'){child=node('pre');child.append(node('code',token.text));}
      else if(token.type==='hr')child=node('hr');
      else if(token.type==='table'){
        child=node('div');child.className='agent-table-scroll';
        const table=node('table'),head=node('thead'),body=node('tbody'),header=node('tr');
        for(const cell of token.header){const th=node('th');inline(th,cell.tokens);header.append(th);}head.append(header);
        for(const row of token.rows){const tr=node('tr');for(const cell of row){const td=node('td');inline(td,cell.tokens);tr.append(td);}body.append(tr);}
        table.append(head,body);child.append(table);
      }
      else child=node('p',token.raw||token.text||'');
      parent.append(child);
    }
  }
  function render(text) {
    const result=node('div');result.className='agent-answer';
    if(window.marked)blocks(result,marked.lexer(text,{gfm:true,breaks:false}));
    else result.append(node('p',text));
    return result;
  }
  window.AgentFormat={render};
})();
