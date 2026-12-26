chrome.action.onClicked.addListener(async tab => {
  if (!tab.id || !/^https?:/.test(tab.url || '')) return;
  try { await chrome.scripting.executeScript({target:{tabId:tab.id},files:['copier.js']}); }
  catch(e){ console.warn('Conversation Copier:',e.message); }
});
// Only inspect the selected conversation already loaded in the app. No network calls or credentials.
function selectedChat(){
  try {
    const root=document.querySelector('#app');
    const store=root?.__vue_app__?.config?.globalProperties?.$store || root?.__vue_app__?._context?.config?.globalProperties?.$store || root?.__vue__?.$store;
    const g=store?.getters; const c=g?.getSelectedChat;
    if(!c || !Array.isArray(c.messages) || !c.id) return null;
    const route=location.pathname.match(/\/conversations\/(\d+)/);
    if(!route || String(c.id)!==route[1]) return null;
    const s=c.meta?.sender || {}; const a=c.meta?.assignee || {};
    const inbox=g['inboxes/getInbox']?.(c.inbox_id)||{};
    const arr=x=>Array.isArray(x)?x.map(String).join(', '):String(x??'');
    const txt=x=>typeof x==='string'?x:'';
    const messages=c.messages.map(m=>{
      const e=m.content_attributes?.email||{}, sender=m.sender||{}, attachments=Array.isArray(m.attachments)?m.attachments:[];
      return {id:String(m.id),type:m.message_type,private:!!m.private,name:txt(sender.name),email:txt(sender.email),phone:txt(sender.phone_number),from:arr(e.from),to:arr(e.to||m.content_attributes?.to_emails),cc:arr(e.cc),subject:txt(e.subject),date:m.created_at,body:txt(e.text_content?.full||e.textContent?.full||m.content),html:txt(e.html_content?.full||e.htmlContent?.full),attachments:attachments.map(x=>txt(x.file_type)||'attachment')};
    });
    return {id:String(c.id),name:txt(s.name),email:txt(s.email),phone:txt(s.phone_number),assignee:txt(a.name),status:txt(c.status),channel:txt(inbox.channel_type),inbox:txt(inbox.name),messages};
  } catch {return null;}
}
chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
  if(msg?.kind!=='selected-chat' || !sender.tab?.id || !/\/conversations\/\d+/.test(sender.url||''))return;
  chrome.scripting.executeScript({target:{tabId:sender.tab.id},world:'MAIN',func:selectedChat}).then(r=>reply(r[0]?.result||null)).catch(()=>reply(null));return true;
});
