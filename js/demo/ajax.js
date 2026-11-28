/* Same endpoint contracts used by the original frontend scripts, served in memory. */
(() => {
  const {state,save,fileData}=Demo;
  const bad=errors=>{throw {responseJSON:{errors},status:422};};
  const emailOK=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  async function handle(path,data) {
    const d=data instanceof FormData?Object.fromEntries(data):data||{};
    if (path==='/send-message') {
      const e={};if (!d.name?.trim()||d.name.length>100)e.name='The name field is required (maximum 100 characters).';if(!emailOK(d.email)||d.email.length>255)e.email='The email must be a valid email address.';if(!d.message?.trim()||d.message.length>1000)e.message='The message field is required (maximum 1000 characters).';if(Object.keys(e).length)bad(e);
      state.messages.push({id:state.nextMessage++,name:d.name,email:d.email,message:d.message,seen:0,received_at:new Date().toLocaleDateString('en-GB')});save();return {message:'Thank you! Your message has been sent. (Demo: saved in this tab only.)',notify:{status:state.notification,data:d}};
    }
    if(path==='/notify-admin')return {status:true};
    if(!Demo.account()?.verified)throw {status:403,responseJSON:{errors:{}}};
    if(path==='/admin/core/message/read'){state.messages.forEach(m=>{if(m.id<=d.last_id)m.seen=1;});save();return true;}
    if(path==='/admin/core/message/notification'){state.notification=!state.notification;save();return true;}
    if(path==='/admin/core/message/destroy'){state.messages=state.messages.filter(m=>m.id!==Number(d.id));save();return true;}
    if(path==='/admin/photo/destroy'){const p=state.photos.find(p=>p.id===Number(d.id));if(p)delete state.images[p.filename];state.photos=state.photos.filter(p=>p.id!==Number(d.id));save();return true;}
    if(path==='/admin/photo/store'||path==='/admin/photo/update'){
      const adding=path.endsWith('/store');if((d.caption||'').length>500)bad({caption:'The caption may not be greater than 500 characters.'});
      if(adding&&!d.photo?.size)bad({photo:'The photo field is required.'});
      let filename;try{filename=await fileData(d.photo);}catch(e){bad({photo:e.message});}
      if(adding){state.photos.push({id:state.nextPhoto++,section:d.section,filename,caption:d.caption||''});}
      else {const p=state.photos.find(p=>p.id===Number(d.id));if(!p)bad({photo:'Photo not found.'});if(filename){delete state.images[p.filename];p.filename=filename;}p.caption=d.caption||'';}
      save();return true;
    }
    throw {status:404,responseJSON:{errors:{}}};
  }
  $.ajax = function(options) {
    const deferred=$.Deferred();
    Promise.resolve().then(()=>handle(options.url,options.data)).then(result=>{options.success?.(result);deferred.resolve(result);},err=>{const failure=err.responseJSON?err:{status:500,responseJSON:{errors:{photo:'Unable to save. Browser storage may be full.'}}};options.error?.(failure);deferred.reject(failure);}).finally(()=>options.complete?.());
    return deferred.promise();
  };
})();
