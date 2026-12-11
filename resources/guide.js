// Ask your AI: copy the prompt alone, or the prompt with the whole manual.
(function(){
  var p=document.getElementById('aiPrompt');if(!p)return;
  var said=document.getElementById('aiSaid'),fb=document.getElementById('aiFallback');
  function copy(text,label){
    function ok(){said.textContent=label;fb.hidden=true;setTimeout(function(){said.textContent=''},2600)}
    function manual(){fb.value=text;fb.hidden=false;fb.focus();fb.select();said.textContent='Select all and copy'}
    try{navigator.clipboard.writeText(text).then(ok,manual)}catch(e){manual()}
  }
  document.getElementById('aiCopy').addEventListener('click',function(){copy(p.textContent,'Prompt copied')});
  // The manual is fetched when the page opens, so the copy itself can happen inside the tap.
  var full=null;
  fetch('/llms-full.txt').then(function(r){return r.ok?r.text():null}).then(function(t){full=t}).catch(function(){});
  document.getElementById('aiCopyAll').addEventListener('click',function(){
    if(!full){said.textContent='Still loading. Try again in a second.';return}
    var q=p.textContent.replace('First read the manual: https://luciacam.app/llms-full.txt','The manual follows below this message.');
    copy(q+'\n\n---\n\n'+full,'Manual copied');
  });
})();
