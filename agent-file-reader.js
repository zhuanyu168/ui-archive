'use strict';
window.AgentFileReader=(()=>{
  function checkText(text){
    if(!text.trim())throw new Error('文件没有可读取的文字，请改用 UI 截图。');
    if(text.length>20000)throw new Error('文字超过 20,000 字，请拆分后上传。');
    return text;
  }
  function preview(name,text){
    const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=800;
    const ctx=canvas.getContext('2d');ctx.fillStyle='#fafafa';ctx.fillRect(0,0,1200,800);
    ctx.fillStyle='#287760';ctx.font='22px Arial';ctx.fillText('DOCUMENT / 文档笔记',64,72);
    ctx.fillStyle='#222';ctx.font='bold 36px Arial';ctx.fillText(name.slice(0,36),64,137);
    ctx.strokeStyle='#ddd';ctx.beginPath();ctx.moveTo(64,176);ctx.lineTo(1136,176);ctx.stroke();
    ctx.font='24px Arial';ctx.fillStyle='#555';
    const rows=[];
    for(const line of text.split(/\r?\n/).filter(v=>v.trim())){
      let row='';for(const char of line){if(ctx.measureText(row+char).width>1060){rows.push(row);row='';}row+=char;}rows.push(row);
      if(rows.length>14)break;
    }
    rows.slice(0,14).forEach((row,i)=>ctx.fillText(row,64,228+i*36));
    return canvas.toDataURL('image/jpeg',.85);
  }
  async function pdf(file){
    const lib=await import('./assets/vendor/pdfjs/pdf.mjs');
    lib.GlobalWorkerOptions.workerSrc=new URL('./assets/vendor/pdfjs/pdf.worker.mjs',location.href).href;
    const base=new URL('./assets/vendor/pdfjs/',location.href).href;
    const loading=lib.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,useSystemFonts:true,standardFontDataUrl:base+'standard_fonts/',wasmUrl:base+'wasm/'});
    try{
      const doc=await loading.promise;
      if(doc.numPages>8)throw new Error('PDF 最多 8 页，请先选取要分析的页面。');
      let text='',image='';
      for(let i=1;i<=doc.numPages;i++){
        const page=await doc.getPage(i),content=await page.getTextContent();
        text+='\n[第 '+i+' 页]\n'+content.items.map(item=>item.str+(item.hasEOL?'\n':' ')).join('');
        if(text.length>20000)throw new Error('PDF 文字超过 20,000 字，请拆分后上传。');
        if(i===1){
          const initial=page.getViewport({scale:1}),scale=Math.min(2,1400/Math.max(initial.width,initial.height)),viewport=page.getViewport({scale});
          const canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
          await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;image=canvas.toDataURL('image/jpeg',.85);
        }
        page.cleanup();
      }
      return {file:{name:file.name,type:'pdf',content:image,text,pages:doc.numPages},image,description:doc.numPages+' 页 · 首页面图像及全文文字'};
    }catch(error){if(error.name==='PasswordException')throw new Error('PDF 有密码保护，请上传解锁后的文件。');if(error.name==='InvalidPDFException')throw new Error('PDF 文件无效或已损坏，请重新导出后上传。');throw error;}
    finally{await loading.destroy();}
  }
  async function docx(file){
    const zip=await JSZip.loadAsync(await file.arrayBuffer());
    const entry=zip.file('word/document.xml');
    if(!entry||Object.keys(zip.files).length>1000||entry._data.uncompressedSize>2000000)throw new Error('无法读取这个 Word 文件，请导出为 PDF 或 TXT。');
    const xml=await entry.async('string');
    if(xml.length>2000000)throw new Error('Word 文档内容过大，请拆分后上传。');
    const doc=new DOMParser().parseFromString(xml,'application/xml');
    if(doc.querySelector('parsererror'))throw new Error('Word 文件内容损坏。');
    return checkText([...doc.getElementsByTagNameNS('*','p')].map(p=>[...p.getElementsByTagNameNS('*','t')].map(t=>t.textContent).join('')).join('\n'));
  }
  async function read(file){
    if(!file||file.size>8*1024*1024)throw new Error('文件最大 8 MB，请缩小或拆分后上传。');
    if(file.name.length>180)throw new Error('文件名过长，请缩短后上传。');
    const ext=file.name.split('.').pop().toLowerCase();
    if(['png','jpg','jpeg','webp'].includes(ext)){
      let image;try{image=await readImage(file);}catch{throw new Error('图片无法读取，请重新导出为 PNG、JPG 或 WEBP。');}if(image.length>=2400000)throw new Error('图片压缩后仍过大，请缩小后上传。');
      return {file:{name:file.name,type:'image',content:image},image,description:'UI 截图'};
    }
    if(ext==='pdf')return pdf(file);
    let text;
    if(ext==='docx'){try{text=await docx(file);}catch(error){if(error.message.includes('Word')||error.message.includes('20,000')||error.message.includes('文字'))throw error;throw new Error('Word 文件无法读取，请导出为 PDF 或 TXT 后上传。');}}
    else if(['md','txt','html','htm','css','js','json','csv','svg'].includes(ext)){
      if(file.size>100000)throw new Error('文字文件最大 100 KB，请拆分后上传。');
      const bytes=new Uint8Array(await file.arrayBuffer());
      const decoder=bytes[0]===255&&bytes[1]===254?new TextDecoder('utf-16le',{fatal:true}):new TextDecoder('utf-8',{fatal:true});
      try{text=checkText(decoder.decode(bytes));}catch(error){if(error instanceof TypeError)throw new Error('文字编码无法识别，请另存为 UTF-8 后上传。');throw error;}
    }else throw new Error('暂不支持这个格式。可上传截图、PDF、DOCX、MD、TXT 或 HTML 等文字文件；设计源文件请导出为图片或 PDF。');
    return {file:{name:file.name,type:'document',content:text},image:preview(file.name,text),description:ext==='docx'?'Word 文字 · 未分析内嵌图片':'文字资料 · '+text.length.toLocaleString()+' 字'};
  }
  return {read};
})();
