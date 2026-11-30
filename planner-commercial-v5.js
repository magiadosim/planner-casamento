/* MAGIA PARA TODOS — COMERCIAL V5
   Plano único: R$ 99,90 por semestre.
   Assessoria personalizada: R$ 199,90.
*/
state.purchaseClaims=state.purchaseClaims||[];
state.latestPurchaseClaim=state.latestPurchaseClaim||null;

const MPT_V5_PRICE='R$ 99,90';
const MPT_V5_PRICE_LONG='R$ 99,90 por semestre';
const MPT_V5_PIX_KEY='amagiadosim2026@gmail.com';
const MPT_V5_WHATSAPP='5521984629190';
const MPT_V5_ADVISORY_PRICE='R$ 199,90';

function mptV5ClaimStatusLabel(status){
  return ({
    awaiting_proof:'Aguardando comprovante',
    proof_sent:'Comprovante informado',
    auto_activated:'Liberado — em conferência',
    manual_review:'Aguardando conferência manual',
    verified:'Pagamento confirmado',
    rejected:'Pagamento não confirmado',
    suspended:'Acesso suspenso'
  })[status]||status||'Sem solicitação';
}

function mptV5ProofWhatsAppUrl(){
  const couple=state.wedding?.couple_name||state.profile?.full_name||'Cliente';
  const email=state.user?.email||state.profile?.email||'';
  const message='Olá! Realizei o pagamento de R$ 99,90 referente ao acesso completo semestral do Magia Para Todos. Cliente: '+couple+(email?' | E-mail: '+email:'')+'. Estou enviando o comprovante nesta conversa para ativação do meu acesso.';
  return 'https://wa.me/'+MPT_V5_WHATSAPP+'?text='+encodeURIComponent(message);
}


function mptV5CountdownText(activateAt){
  if(!activateAt)return '02:00';
  const diff=Math.max(0,new Date(activateAt).getTime()-Date.now());
  const total=Math.ceil(diff/1000);
  const m=Math.floor(total/60);
  const s=total%60;
  return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
}

function mptV5AccessPage(){
  const claim=state.latestPurchaseClaim;
  const status=claim?.status||null;

  let action='';
  if(!claim||['rejected','suspended','verified'].includes(status)){
    action='<button type="button" class="btn-primary mpt-v5-main-action" id="mpt-v5-paid">Já realizei o pagamento</button>';
  }else if(status==='awaiting_proof'){
    action=
      '<a class="btn-primary mpt-v5-main-action" href="'+mptV5ProofWhatsAppUrl()+'" target="_blank" rel="noopener" id="mpt-v5-proof-whatsapp">Enviar comprovante no WhatsApp</a>'+
      '<button type="button" class="btn-secondary mpt-v5-main-action" id="mpt-v5-proof-sent">Já enviei meu comprovante</button>';
  }else if(status==='proof_sent'){
    action='<div class="mpt-v5-countdown"><span>Acesso completo em</span><strong id="mpt-activation-countdown">'+mptV5CountdownText(claim.activate_at)+'</strong><small>após o envio do comprovante</small></div>';
  }else if(status==='auto_activated'){
    action='<div class="mpt-v5-success-box"><strong>✓ Acesso completo liberado</strong><span>Seu pagamento está em conferência administrativa.</span></div>';
  }else if(status==='manual_review'){
    action='<div class="mpt-v5-warning"><strong>Comprovante recebido</strong><span>Por segurança, esta ativação está aguardando conferência manual da nossa equipe. Você não precisa enviar novamente.</span></div>';
  }

  const suspended=status==='suspended';
  return '<div class="page mpt-v5-access-page">'+
    '<div class="mpt-v5-access-shell">'+
      '<section class="card mpt-v5-plan-card">'+
        '<div class="mpt-v5-plan-kicker">MAGIA PARA TODOS</div>'+
        '<h1>Acesso Completo</h1>'+
        '<p class="mpt-v5-plan-lead">Um único plano para organizar todas as etapas do casamento, sem módulos vendidos separadamente.</p>'+
        '<div class="mpt-v5-price"><strong>'+MPT_V5_PRICE+'</strong><span>POR SEMESTRE</span></div>'+
        '<div class="mpt-v5-includes">'+
          '<span>✓ Festa de Casamento</span><span>✓ Cerimonial</span><span>✓ Organização da Casa</span><span>✓ Lista de Presentes</span><span>✓ Lua de Mel</span><span>✓ Financeiro e planilhas</span>'+
        '</div>'+
        (suspended?'<div class="mpt-v5-warning"><strong>Pagamento não confirmado.</strong><span>Seu acesso foi suspenso. Envie o comprovante ou fale conosco para regularizar.</span></div>':'')+
        '<div class="mpt-v5-steps">'+
          '<div><b>1</b><span>Faça o Pix de <strong>R$ 99,90</strong>.</span></div>'+
          '<div><b>2</b><span>Clique em <strong>“Já realizei o pagamento”</strong>.</span></div>'+
          '<div><b>3</b><span>Envie o comprovante no WhatsApp <strong>(21) 98462-9190</strong>.</span></div>'+
          '<div><b>4</b><span>Depois do envio, confirme no site. O acesso completo é liberado em até <strong>2 minutos</strong>.</span></div>'+
        '</div>'+
        '<div class="mpt-v5-pix"><span>CHAVE PIX • E-MAIL</span><strong>'+MPT_V5_PIX_KEY+'</strong><button type="button" class="btn-secondary" id="mpt-v5-copy-pix">Copiar chave Pix</button></div>'+
        '<p class="mpt-v5-proof-rule"><strong>Importante:</strong> o acesso completo somente é liberado após você informar que já enviou o comprovante. O pagamento será conferido pela nossa equipe. Caso não seja identificado, o acesso poderá ser suspenso em até 24 horas.</p>'+
        '<div class="mpt-v5-actions">'+action+'</div>'+
        '<p class="mpt-v5-legal-note">Ao contratar, você concorda com os <a href="termos.html" target="_blank" rel="noopener">Termos de Uso</a> e a <a href="privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a>.</p>'+
      '</section>'+
      '<aside class="card mpt-v5-advisory">'+
        '<span>ATENDIMENTO OPCIONAL</span><h2>Assessoria Personalizada</h2><p>Reunião individual de até 1 hora por chamada/Google Meet para organizar prioridades, cronograma e próximos passos.</p><strong>'+MPT_V5_ADVISORY_PRICE+'</strong><button type="button" class="btn-secondary" data-open-advisory-agenda>Agendar assessoria</button>'+
      '</aside>'+
    '</div>'+
  '</div>';
}

accessBlockedView=function(){
  return mptV5AccessPage();
};

premiumHubView=function(){
  return '<div class="page mpt-v5-commercial-info">'+
    '<div class="page-head"><div><div class="eyebrow">ACESSO COMPLETO</div><h1>Seu Planner completo</h1><p>Não existem módulos extras para comprar: todas as ferramentas fazem parte do mesmo acesso semestral.</p></div></div>'+
    '<section class="card card-pad mpt-v5-active-plan"><div><span>VALOR DO ACESSO</span><h2>R$ 99,90 <small>por semestre</small></h2><p>Festa, Cerimonial, Casa, Lista de Presentes, Lua de Mel, financeiro e demais ferramentas incluídas.</p></div><span class="badge success">Acesso completo</span></section>'+
    '<section class="card card-pad mpt-v5-active-advisory"><div><span>ASSESSORIA PERSONALIZADA</span><h2>R$ 199,90</h2><p>Serviço opcional de atendimento individual de até 1 hora.</p></div><button type="button" class="btn-primary" data-open-advisory-agenda>Agendar assessoria</button></section>'+
  '</div>';
};

handleUnlockFeature=function(){ goto('premium'); };

plansView=function(){
  const p=state.plans.find(x=>x.slug==='acesso-completo');
  return '<div class="page">'+
    '<div class="page-head"><div><h1>Plano comercial</h1><p>O Magia Para Todos trabalha com um único acesso semestral.</p></div></div>'+
    '<section class="card card-pad mpt-v5-admin-plan"><div><span>PLANO ÚNICO</span><h2>Acesso Completo</h2><strong>R$ 99,90 por semestre</strong><p>Todas as funcionalidades ativas do sistema ficam incluídas. A única contratação adicional é a Assessoria Personalizada de R$ 199,90.</p></div><span class="badge '+(p?.active?'success':'warning')+'">'+(p?.active?'Ativo':'Aguardando migração V5')+'</span></section>'+
  '</div>';
};

adminClientCard=function(c){
  const whatsapp=normalizeWhatsApp(c.whatsapp||'');
  const claim=(state.purchaseClaims||[]).find(x=>x.client_user_id===c.id);
  return '<div class="card card-pad planner-admin-client" data-client-card="'+c.id+'">'+
    '<div class="card-title"><div><h2>'+esc(c.couple_name||c.full_name||'Cliente')+'</h2><span class="sub">'+esc(c.email||'')+(c.wedding_date?' • '+dateBR(c.wedding_date):'')+'</span></div><span class="badge '+(c.access_status==='active'?'success':'danger')+'">'+(c.access_status==='active'?'Ativo':c.access_status==='expired'?'Expirado':'Bloqueado')+'</span></div>'+
    '<div class="planner-admin-client-meta">'+
      '<div><span>WhatsApp</span><strong>'+(whatsapp?'<a href="https://wa.me/'+whatsapp+'" target="_blank" rel="noopener">'+esc(formatWhatsApp(whatsapp))+'</a>':'Não informado')+'</strong></div>'+
      '<div><span>Cadastro</span><strong>'+esc(usageTimeLabel(c.created_at))+'</strong></div>'+
      '<div><span>Validade</span><strong>'+esc(accessTimeLabel(c.access_expires_at))+'</strong></div>'+
      '<div><span>Pagamento</span><strong>'+esc(mptV5ClaimStatusLabel(claim?.status))+'</strong></div>'+
    '</div>'+
    '<div class="planner-admin-grid">'+
      '<div class="field"><label>Plano</label><select class="input planner-plain-input" name="plan_id"><option value="">Sem acesso</option>'+state.plans.map(p=>'<option value="'+p.id+'" '+(p.id===c.plan_id?'selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select></div>'+
      '<div class="field"><label>Status</label><select class="input planner-plain-input" name="access_status"><option value="active" '+(c.access_status==='active'?'selected':'')+'>Ativo</option><option value="paused" '+(c.access_status==='paused'?'selected':'')+'>Pausado</option><option value="expired" '+(c.access_status==='expired'?'selected':'')+'>Expirado</option></select></div>'+
      '<div class="field"><label>Validade</label><input class="input planner-plain-input" name="access_expires_at" type="date" value="'+esc(c.access_expires_at||'')+'"></div>'+
    '</div>'+
    '<div class="field"><label>Observações internas</label><textarea class="input planner-plain-input planner-admin-notes" name="notes">'+esc(c.admin_notes||'')+'</textarea></div>'+
    '<div class="action-row"><button type="button" class="btn-primary" data-manage-planner-wedding="'+esc(c.id)+'">Gerenciar casamento</button></div>'+
    plannerAdminEditForm(c)+
    '<div class="action-row"><span class="small muted save-status"></span><button type="button" class="btn-danger" data-delete-planner-client="'+c.id+'">Excluir cliente</button><button class="btn-primary admin-save-client" data-client-id="'+c.id+'">Salvar alterações</button></div>'+
  '</div>';
};

function mptV5AdminClaimsPanel(){
  const pending=(state.purchaseClaims||[]).filter(c=>['awaiting_proof','proof_sent','auto_activated','manual_review'].includes(c.status));
  if(!pending.length)return '<section class="card card-pad mpt-v5-admin-alert empty"><strong>Nenhuma compra aguardando conferência.</strong></section>';

  return '<section class="mpt-v5-admin-purchases"><div class="mpt-v5-admin-purchases-head"><div><span>NOVAS COMPRAS</span><h2>'+pending.length+' aguardando sua atenção</h2></div><span class="badge warning">'+pending.length+'</span></div>'+
    pending.map(claim=>{
      const client=(state.adminClients||[]).find(c=>c.id===claim.client_user_id)||{};
      return '<article class="card card-pad mpt-v5-claim" data-v5-claim="'+claim.id+'">'+
        '<div><strong>'+esc(client.couple_name||client.full_name||client.email||'Cliente')+'</strong><span>'+esc(client.email||'')+' • '+MPT_V5_PRICE_LONG+'</span><small>'+esc(mptV5ClaimStatusLabel(claim.status))+' • '+new Date(claim.created_at).toLocaleString('pt-BR')+'</small></div>'+
        '<div class="action-row">'+
          '<button class="btn-primary" data-v5-verify="'+claim.id+'">Confirmar pagamento</button>'+
          '<button class="btn-danger" data-v5-suspend="'+claim.id+'">Suspender</button>'+
        '</div>'+
      '</article>';
    }).join('')+
  '</section>';
}

const mptV5BaseAdminView=adminView;
adminView=function(){
  const html=mptV5BaseAdminView();
  return html.replace('<div class="grid grid-4 planner-admin-kpis">','<div class="action-row"><button type="button" class="btn-primary" data-open-couple-profiles>Editar perfis dos casais</button></div><section class="card card-pad"><h2>Assessoria Personalizada</h2><button class="btn-secondary" type="button" data-open-advisory-agenda>Gerenciar agenda da assessoria</button></section>'+plannerSignupControl()+plannerAdminCreateForm()+plannerClientSearchView()+mptV5AdminClaimsPanel()+'<div class="grid grid-4 planner-admin-kpis">');
};

const mptV5BaseLoadData=loadData;
loadData=async function(){
  await mptV5BaseLoadData();
  if(!state.session||plannerWeddingWorkspace())return;

  if(state.role==='admin'){
    const res=await sb.from('planner_purchase_claims').select('*').order('created_at',{ascending:false});
    state.purchaseClaims=res.error?[]:(res.data||[]);
    state.latestPurchaseClaim=null;
    state.plans=(state.plans||[]).filter(p=>p.slug==='acesso-completo');
    return;
  }

  try{
    const refreshed=await sb.rpc('refresh_planner_purchase');
    if(!refreshed.error&&refreshed.data?.changed){
      await mptV5BaseLoadData();
    }
  }catch(error){console.warn(error);}

  const claims=await sb.from('planner_purchase_claims').select('*').eq('client_user_id',state.user.id).order('created_at',{ascending:false}).limit(10);
  state.purchaseClaims=claims.error?[]:(claims.data||[]);
  state.latestPurchaseClaim=state.purchaseClaims[0]||null;
  state.plans=(state.plans||[]).filter(p=>p.slug==='acesso-completo');
};

async function mptV5Reload(){
  state.loading=true;render();
  await loadData();
  state.loading=false;render();
}

async function mptV5StartPurchase(){
  const btn=document.getElementById('mpt-v5-paid');
  if(btn){btn.disabled=true;btn.textContent='Registrando...';}
  const res=await sb.rpc('start_planner_purchase');
  if(res.error){console.error(res.error);toast('Não foi possível registrar agora. Verifique se a migração V5 foi executada.');if(btn){btn.disabled=false;btn.textContent='Já realizei o pagamento';}return;}
  await mptV5Reload();
}

async function mptV5ConfirmProof(){
  const claim=state.latestPurchaseClaim;
  if(!claim)return;
  const btn=document.getElementById('mpt-v5-proof-sent');
  if(btn){btn.disabled=true;btn.textContent='Confirmando...';}
  const res=await sb.rpc('confirm_planner_proof_sent',{p_claim_id:claim.id});
  if(res.error){console.error(res.error);toast('Não foi possível confirmar o envio do comprovante.');if(btn){btn.disabled=false;btn.textContent='Já enviei meu comprovante';}return;}
  await mptV5Reload();
}

async function mptV5VerifyClaim(id){
  const res=await sb.rpc('admin_verify_planner_purchase',{p_claim_id:id});
  if(res.error){console.error(res.error);toast('Não foi possível confirmar o pagamento.');return;}
  toast('Pagamento confirmado e acesso mantido.');
  await mptV5Reload();
}

async function mptV5SuspendClaim(id){
  if(!confirm('Suspender o acesso deste cliente por pagamento não confirmado?'))return;
  const res=await sb.rpc('admin_suspend_planner_purchase',{p_claim_id:id,p_notes:'Pagamento não localizado na conferência administrativa.'});
  if(res.error){console.error(res.error);toast('Não foi possível suspender o acesso.');return;}
  toast('Acesso suspenso.');
  await mptV5Reload();
}

function mptV5StartTimer(){
  if(window.MPT_V5_TIMER){clearInterval(window.MPT_V5_TIMER);window.MPT_V5_TIMER=null;}
  const claim=state.latestPurchaseClaim;
  const el=document.getElementById('mpt-activation-countdown');
  if(!el||claim?.status!=='proof_sent'||!claim.activate_at)return;

  let checking=false;
  const tick=async()=>{
    const diff=new Date(claim.activate_at).getTime()-Date.now();
    el.textContent=mptV5CountdownText(claim.activate_at);
    if(diff<=0&&!checking){
      checking=true;
      clearInterval(window.MPT_V5_TIMER);
      const res=await sb.rpc('refresh_planner_purchase');
      if(!res.error)await mptV5Reload();
      else checking=false;
    }
  };
  tick();
  window.MPT_V5_TIMER=setInterval(tick,1000);
}


function mptV5StartVerificationTimer(){
  if(window.MPT_V5_VERIFICATION_TIMER){
    clearTimeout(window.MPT_V5_VERIFICATION_TIMER);
    window.MPT_V5_VERIFICATION_TIMER=null;
  }

  const claim=state.latestPurchaseClaim;
  if(state.role==='admin'||claim?.status!=='auto_activated'||!claim.verification_deadline)return;

  const diff=new Date(claim.verification_deadline).getTime()-Date.now();
  const refreshAtDeadline=async()=>{
    try{
      const res=await sb.rpc('refresh_planner_purchase');
      if(!res.error&&res.data?.changed)await mptV5Reload();
    }catch(error){console.warn(error);}
  };

  if(diff<=0){
    refreshAtDeadline();
    return;
  }

  window.MPT_V5_VERIFICATION_TIMER=setTimeout(refreshAtDeadline,Math.min(diff+1000,2147483000));
}

if(!window.MPT_V5_VISIBILITY_BOUND){
  window.MPT_V5_VISIBILITY_BOUND=true;
  document.addEventListener('visibilitychange',async()=>{
    if(document.visibilityState!=='visible'||!state.session||state.role==='admin')return;
    try{
      const res=await sb.rpc('refresh_planner_purchase');
      if(!res.error&&res.data?.changed)await mptV5Reload();
    }catch(error){console.warn(error);}
  });
}

const mptV5BaseDashboard=dashboardView;
dashboardView=function(){
  const base=mptV5BaseDashboard();
  const claim=state.latestPurchaseClaim;
  if(claim?.status!=='auto_activated')return base;
  const notice='<div class="card card-pad mpt-v5-review-banner"><strong>Pagamento em conferência</strong><span>Seu acesso está liberado. O comprovante será conferido em até 24 horas; se o pagamento não for identificado, o acesso poderá ser suspenso.</span></div>';
  return base.replace('<div class="page',notice+'<div class="page');
};

async function deletePlannerClient(button){
  const id=button.dataset.deletePlannerClient;
  const client=state.adminClients.find(item=>item.id===id);
  if(state.role!=='admin'||!client||button.disabled)return;
  const saveButton=button.closest('[data-client-card]').querySelector('.admin-save-client');
  if(saveButton.disabled)return;
  const name=client.couple_name||client.full_name||client.email||'Cliente';
  if(!confirm(`Excluir definitivamente “${name}”? A conta, os dados do casamento e os arquivos do Planner serão apagados.`))return;

  button.disabled=true;
  saveButton.disabled=true;
  try{
    const {data:files,error:listError}=await sb.rpc('planner_delete_client',{p_client_id:id,p_delete:false});
    if(listError)throw listError;

    const filesByBucket=new Map();
    for(const {bucket,path} of files){
      if(!filesByBucket.has(bucket))filesByBucket.set(bucket,[]);
      filesByBucket.get(bucket).push(path);
    }
    for(const [bucket,paths] of filesByBucket){
      for(let offset=0;offset<paths.length;offset+=100){
        const {error}=await sb.storage.from(bucket).remove(paths.slice(offset,offset+100));
        if(error)throw error;
      }
    }

    const {error}=await sb.rpc('planner_delete_client',{p_client_id:id,p_delete:true});
    if(error)throw error;
  }catch(error){
    console.error('Erro ao excluir cliente do Planner',error);
    toast('Não foi possível concluir a exclusão. Atualize a lista e tente novamente.');
    return;
  }finally{
    button.disabled=false;
    saveButton.disabled=false;
  }

  state.adminClients=state.adminClients.filter(item=>item.id!==id);
  render();
  toast('Cliente excluído.');
}

const mptV5BaseBind=bind;
bind=function(){
  mptV5BaseBind();
  bindPlannerClientSearch();
  document.querySelectorAll('[data-planner-admin-client-form]').forEach(form=>{
    form.onsubmit=savePlannerAdminClient;
  });
  document.querySelectorAll('[data-delete-planner-client]').forEach(button=>{
    button.onclick=()=>deletePlannerClient(button);
  });

  const paid=document.getElementById('mpt-v5-paid');if(paid)paid.onclick=mptV5StartPurchase;
  const proof=document.getElementById('mpt-v5-proof-sent');if(proof)proof.onclick=mptV5ConfirmProof;
  const copy=document.getElementById('mpt-v5-copy-pix');if(copy)copy.onclick=async()=>{
    try{await navigator.clipboard.writeText(MPT_V5_PIX_KEY);copy.textContent='Chave copiada ✓';toast('Chave Pix copiada.');}
    catch{prompt('Copie a chave Pix:',MPT_V5_PIX_KEY);}
  };

  document.querySelectorAll('[data-v5-verify]').forEach(btn=>btn.onclick=()=>mptV5VerifyClaim(btn.dataset.v5Verify));
  document.querySelectorAll('[data-v5-suspend]').forEach(btn=>btn.onclick=()=>mptV5SuspendClaim(btn.dataset.v5Suspend));

  mptV5StartTimer();
  mptV5StartVerificationTimer();

  if(cfg.captchaSiteKey&&document.getElementById('planner-hcaptcha')&&window.hcaptcha&&!document.getElementById('planner-hcaptcha').dataset.rendered){
    try{
      const node=document.getElementById('planner-hcaptcha');
      window.hcaptcha.render(node,{
        sitekey:cfg.captchaSiteKey,
        callback:token=>{window.PLANNER_CAPTCHA_TOKEN=token;},
        'expired-callback':()=>{window.PLANNER_CAPTCHA_TOKEN=null;},
        'error-callback':()=>{window.PLANNER_CAPTCHA_TOKEN=null;}
      });
      node.dataset.rendered='1';
    }catch(error){console.warn(error);}
  }
};


function mptContextSidebar(r){
  if(state.role!=='client'&&!plannerWeddingWorkspace())return '';

  const active=r.startsWith('fornecedores/')?'fornecedores':r;
  const weddingRoutes=['festa-casamento',...weddingPartyNav.map(x=>x[0])];

  let title='';
  let eyebrow='ÁREA';
  let items=[];

  if(weddingRoutes.includes(active)){
    title='Casamento';
    eyebrow='ORGANIZAÇÃO';
    items=weddingPartyNav.map(([key,label,icon,feature])=>({
      key,label,icon,feature,type:'route',
      active:active===key
    }));
  }else if(active==='cerimonial'){
    title='Cerimonial';
    eyebrow='GRANDE DIA';
    items=[
      ['roteiro','Roteiro'],
      ['agenda','Agenda'],
      ['cerimonia','Cerimônia'],
      ['momentos','Momentos'],
      ['financeiro','Financeiro'],
      ['compartilhar','Compartilhar']
    ].map(([key,label])=>({
      key,label,type:'tab',area:'cerimonial',
      active:state.ceremonyTab===key
    }));
  }else if(active==='organizacao-casa'){
    title='Casa';
    eyebrow='NOVA CASA';
    items=[
      ['dashboard','Visão geral'],
      ['lista','Lista de enxoval'],
      ['sugestoes','Sugestões'],
      ['presentes','Lista de presentes'],
      ['financeiro','Financeiro']
    ].map(([key,label])=>({
      key,label,type:'tab',area:'casa',
      active:state.homeTab===key
    }));
  }else if(active==='lua-de-mel'){
    title='Lua de Mel';
    eyebrow='VIAGEM';
    items=[
      ['dashboard','Visão geral'],
      ['roteiro','Roteiro'],
      ['reservas','Reservas'],
      ['checklist','Checklist'],
      ['financeiro','Financeiro']
    ].map(([key,label])=>({
      key,label,type:'tab',area:'lua-de-mel',
      active:state.honeymoonTab===key
    }));
  }else{
    return '';
  }

  const rows=items.map(item=>{
    const icon=item.icon&&icons[item.icon]?'<span class="mpt-context-icon">'+icons[item.icon]+'</span>':'<span class="mpt-context-dot"></span>';
    const lock=item.feature&&!hasFeature(item.feature)?'<span class="mpt-context-lock">⌑</span>':'<span class="mpt-context-arrow">›</span>';
    if(item.type==='route'){
      return `<a href="#/${item.key}" class="mpt-context-item ${item.active?'active':''}">${icon}<span>${esc(item.label)}</span>${lock}</a>`;
    }
    return `<button type="button" class="mpt-context-item ${item.active?'active':''}" data-context-area="${item.area}" data-context-tab="${item.key}">${icon}<span>${esc(item.label)}</span><span class="mpt-context-arrow">›</span></button>`;
  }).join('');

  return `<aside class="mpt-context-sidebar" aria-label="Opções de ${esc(title)}">
    <div class="mpt-context-head">
      <span>${eyebrow}</span>
      <strong>${esc(title)}</strong>
      <small>Escolha o que deseja acessar</small>
    </div>
    <nav class="mpt-context-nav">${rows}</nav>
  </aside>`;
}

const mptV5BaseShellView=shellView;
shellView=function(r,content){
  let html=mptV5BaseShellView(r,content)
    .replaceAll('Planos e extras','Acesso completo')
    .replaceAll('PLANOS E EXTRAS','ACESSO COMPLETO')
    .replaceAll('Plano Premium','Acesso Completo')
    .replace('<strong>Festa de Casamento</strong>','<strong>Casamento</strong>');

  const context=mptContextSidebar(r);
  if(context){
    html=html.replace(
      '<div class="app-shell client-app-shell">',
      '<div class="app-shell client-app-shell mpt-context-shell">'
    );
    html=html.replace(
      '</aside>\n    <main class="main">',
      `</aside>${context}\n    <main class="main">`
    );
  }
  return html;
};

const mptContextBaseBind=bind;
bind=function(){
  mptContextBaseBind();

  document.querySelectorAll('[data-context-area][data-context-tab]').forEach(btn=>{
    btn.onclick=()=>{
      const area=btn.dataset.contextArea;
      const tab=btn.dataset.contextTab;

      if(area==='cerimonial')state.ceremonyTab=tab;
      if(area==='casa')state.homeTab=tab;
      if(area==='lua-de-mel')state.honeymoonTab=tab;

      render();
      window.scrollTo({top:0,left:0,behavior:'auto'});
    };
  });

  if(window.matchMedia('(max-width:820px)').matches){
    requestAnimationFrame(()=>{
      const activeContext=document.querySelector('.mpt-context-item.active');
      if(activeContext){
        activeContext.scrollIntoView({
          behavior:'smooth',
          block:'nearest',
          inline:'center'
        });
      }
    });
  }
};

function plannerAdminCreateForm(){
  return `<details class="card card-pad">
    <summary>Adicionar cliente</summary>
    <form data-planner-admin-client-form>
      <div class="planner-admin-grid">
        <label class="field">Nome<input class="input" name="client_name" required maxlength="120"></label>
        <label class="field">E-mail<input class="input" type="email" name="client_email" required maxlength="254"></label>
        <label class="field">Senha inicial<input class="input" type="password" name="client_password" required minlength="12" maxlength="72" autocomplete="new-password"></label>
      </div>
      <p class="small muted">Use uma senha exclusiva com pelo menos 12 caracteres. O cadastro manual não envia e-mail.</p>
      <button class="btn-primary" type="submit">Criar cliente</button>
      <span class="small" role="status"></span>
    </form>
  </details>`;
}

function plannerAdminEditForm(client){
  return `<details>
    <summary>Editar perfil do casal</summary>
    <form data-planner-admin-client-form data-edit-client-id="${esc(client.id)}">
      <div class="planner-admin-grid">
        <label class="field">Nome<input class="input" name="client_name" required maxlength="120" value="${esc(client.full_name||'')}"></label>
        <label class="field">WhatsApp<input class="input" type="tel" name="client_whatsapp" maxlength="30" value="${esc(client.whatsapp||'')}"></label>
        <label class="field">Nome do casal<input class="input" name="couple_name" maxlength="120" value="${esc(client.couple_name||'')}"></label>
        <label class="field">Data do casamento<input class="input" type="date" name="wedding_date" value="${esc(client.wedding_date||'')}"></label>
        <label class="field">Local<input class="input" name="venue" maxlength="200" value="${esc(client.venue||'')}"></label>
      </div>
      <button class="btn-primary" type="submit">Salvar dados do cliente</button>
      <span class="small" role="status"></span>
    </form>
  </details>`;
}

async function savePlannerAdminClient(event){
  event.preventDefault();
  const form=event.currentTarget;
  const button=form.querySelector('button[type="submit"]');
  if(state.role!=='admin'||button.disabled)return;
  const status=form.querySelector('[role="status"]');
  const values=new FormData(form);
  const name=values.get('client_name').trim();
  const id=form.dataset.editClientId;
  button.disabled=true;
  status.textContent='Salvando…';
  try{
    if(id){
      const {error}=await sb.rpc('planner_admin_update_client',{
        p_id:id,p_name:name,p_whatsapp:values.get('client_whatsapp'),
        p_couple:values.get('couple_name'),p_date:values.get('wedding_date')||null,p_venue:values.get('venue')
      });
      if(error)throw error;
    }else{
      const {error}=await sb.functions.invoke('planner-admin-create-client',{
        body:{name,email:values.get('client_email'),password:values.get('client_password')}
      });
      if(error){
        const body=await error.context?.json?.().catch(()=>null);
        status.textContent=body?.error||'Não foi possível criar a conta.';
        return;
      }
      form.reset();
    }
    await loadData();
    render();
    toast(id?'Dados do cliente atualizados.':'Cliente criado.');
  }catch(error){
    console.error('Erro ao salvar cliente do Planner',error);
    status.textContent='Não foi possível salvar os dados.';
  }finally{
    button.disabled=false;
  }
}

let plannerClientSearchTerm='';

function plannerClientSearchView(){
  return `<div class="field">
    <label for="planner-client-search">Pesquisar cliente ou casamento</label>
    <input id="planner-client-search" class="input" type="search"
      placeholder="Nome do casal, cliente ou e-mail" value="${esc(plannerClientSearchTerm)}">
    <p id="planner-client-search-empty" class="muted" role="status" hidden>Nenhum resultado encontrado.</p>
  </div>`;
}

function normalizePlannerClientSearch(value){
  return (value||'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLocaleLowerCase('pt-BR');
}

function bindPlannerClientSearch(){
  const input=document.getElementById('planner-client-search');
  if(!input)return;
  const empty=document.getElementById('planner-client-search-empty');
  const clients=new Map(state.adminClients.map(client=>[client.id,client]));
  const cards=[...document.querySelectorAll('.planner-admin-list [data-client-card]')];
  const filter=()=>{
    plannerClientSearchTerm=input.value;
    const words=normalizePlannerClientSearch(input.value).trim().split(/\s+/).filter(Boolean);
    let matches=0;
    for(const card of cards){
      const client=clients.get(card.dataset.clientCard);
      const search=normalizePlannerClientSearch([client?.couple_name,client?.full_name,client?.email].join(' '));
      const visible=words.every(word=>search.includes(word));
      card.style.display=visible?'':'none';
      if(visible)matches++;
    }
    empty.hidden=words.length===0||matches>0;
  };
  input.addEventListener('input',filter);
  filter();
}

/* Agenda da assessoria */
const mptAdvisoryLabels={
  open:'Disponível',requested:'Aguardando liberação da data',payment:'Aguardando pagamento Pix',
  confirmed:'Data confirmada',closed:'Encerrado'
};
let mptAdvisoryDeepLinkOpened=false;

function mptAdvisoryDate(value){
  return new Intl.DateTimeFormat('pt-BR',{
    timeZone:'America/Sao_Paulo',dateStyle:'full',timeStyle:'short'
  }).format(new Date(value));
}

function mptAdvisoryPaymentLink(id){
  const url=new URL(location.pathname,location.origin);
  url.searchParams.set('assessoria',id);
  return url.href;
}

function mptAdvisoryAction(label,action,id,primary=false){
  return `<button type="button" class="${primary?'btn-primary':'btn-secondary'}" data-advisory-action="${action}" data-advisory-slot="${esc(id)}">${label}</button>`;
}

function mptAdvisorySlot(slot,manager,paymentId){
  const id=slot.id;
  let actions='';
  if(manager){
    if(slot.status==='requested')actions+=mptAdvisoryAction('Liberar data','release',id,true);
    if(slot.status==='payment'){
      actions+=mptAdvisoryAction('Confirmar Pix e data','confirm',id,true);
      actions+=`<a class="btn-secondary" href="${esc(mptAdvisoryPaymentLink(id))}">Link de pagamento do casal</a>`;
    }
    if(['open','requested','payment'].includes(slot.status))actions+=mptAdvisoryAction('Encerrar horário','close',id);
  }else if(slot.status==='open'){
    actions=mptAdvisoryAction('Solicitar horário','request',id,true);
  }else if(slot.status==='payment'){
    actions=paymentId===id
      ?`<p>Faça o Pix de <strong>R$ 199,90</strong> para ${esc(MPT_V5_PIX_KEY)}. Depois da conferência do Pix, a data será confirmada aqui.</p>
        <div class="action-row"><button type="button" class="btn-secondary" data-advisory-copy>Copiar chave Pix</button><a class="btn-secondary" href="${esc(mptV5ProofWhatsAppUrlForAdvisory())}" target="_blank" rel="noopener">Enviar comprovante pelo WhatsApp</a></div>`
      :`<a class="btn-primary" href="${esc(mptAdvisoryPaymentLink(id))}">Pagar assessoria por Pix</a>`;
  }
  return `<article class="card card-pad"><strong>${esc(mptAdvisoryDate(slot.starts_at))}</strong>
    <p>${esc(mptAdvisoryLabels[slot.status])}${slot.client?' · '+esc(slot.client):''}</p>
    <div class="action-row" style="flex-wrap:wrap">${actions}</div></article>`;
}

function mptV5ProofWhatsAppUrlForAdvisory(){
  const message='Olá! Estou enviando o comprovante do Pix de R$ 199,90 da Assessoria Personalizada. Minha conta no Planner: '+(state.user?.email||'');
  return 'https://wa.me/'+MPT_V5_WHATSAPP+'?text='+encodeURIComponent(message);
}


function mptAdvisoryDayKey(date){
  const parts=new Intl.DateTimeFormat('en-CA',{
    timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'
  }).formatToParts(date);
  const values=Object.fromEntries(parts.map(part=>[part.type,part.value]));
  return values.year+'-'+values.month+'-'+values.day;
}

function mptAdvisoryCalendar(dialog,onSelect,manager){
  const today=mptAdvisoryDayKey(new Date());
  const [year,month]=today.split('-').map(Number);
  const view=new Date(Date.UTC(year,month-1,1));
  const panel=dialog.querySelector('[data-advisory-calendar]');
  const selection=dialog.querySelector('[data-advisory-selection]');
  const publish=dialog.querySelector('#mpt-advisory-publish');
  let selected='';
  let entries=[];
  let initialized=false;

  function draw(){
    const year=view.getUTCFullYear();
    const month=view.getUTCMonth();
    const numberOfDays=new Date(Date.UTC(year,month+1,0)).getUTCDate();
    const caption=new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric',timeZone:'UTC'}).format(view);
    const occupied=new Set(entries.filter(slot=>slot.status!=='closed').map(slot=>mptAdvisoryDayKey(new Date(slot.starts_at))));
    panel.querySelector('[data-advisory-month]').textContent=caption;
    const cells=Array.from({length:view.getUTCDay()},()=>'<span aria-hidden="true"></span>');
    for(let day=1;day<=numberOfDays;day++){
      const key=new Date(Date.UTC(year,month,day)).toISOString().slice(0,10);
      const scheduled=occupied.has(key);
      cells.push(`<button type="button" class="${key===selected?'btn-primary':'btn-secondary'}" style="width:100%;min-width:0;min-height:38px;padding:3px" data-advisory-day="${key}" aria-label="${esc(mptAdvisoryDate(key+'T12:00:00-03:00').split(' às ')[0])}${scheduled?', com horários':''}" aria-pressed="${key===selected}" ${(manager?key<today&&!scheduled:!scheduled)?'disabled':''}>${day}${scheduled?'<span aria-hidden="true"> •</span>':''}</button>`);
    }
    panel.querySelector('[data-advisory-days]').innerHTML=cells.join('');
    selection.textContent=selected?mptAdvisoryDate(selected+'T12:00:00-03:00').split(' às ')[0]:'Selecione um dia no calendário.';
    if(publish)publish.hidden=!selected||selected<today;
  }

  panel.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    const {advisoryMonth,advisoryDay}=button.dataset;
    if(advisoryMonth)view.setUTCMonth(view.getUTCMonth()+Number(advisoryMonth));
    if(advisoryDay)selected=advisoryDay;
    if(button.hasAttribute('data-advisory-all'))selected='';
    draw();
    if(advisoryDay||button.hasAttribute('data-advisory-all'))onSelect(selected);
    if(advisoryDay)panel.querySelector('[data-advisory-day="'+advisoryDay+'"]')?.focus();
  });
  draw();
  return {
    get day(){return selected;},
    setEntries(slots){
      entries=slots;
      if(!initialized&&!manager&&slots.length){
        const [year,month]=mptAdvisoryDayKey(new Date(slots[0].starts_at)).split('-').map(Number);
        view.setUTCFullYear(year,month-1,1);
      }
      initialized=true;
      draw();
    }
  };
}

function mptOpenAdvisoryAgenda(paymentId=null){
  if(document.getElementById('mpt-advisory-dialog'))return;
  const manager=state.role==='admin';
  const dialog=document.createElement('dialog');
  dialog.id='mpt-advisory-dialog';
  dialog.setAttribute('aria-labelledby','mpt-advisory-title');
  dialog.style.cssText='box-sizing:border-box;width:min(92vw,640px);max-height:85dvh;overflow:auto;border:0;border-radius:16px;padding:0';
  dialog.innerHTML=`<div class="card card-pad">
    <div class="action-row" style="justify-content:space-between"><h2 id="mpt-advisory-title">Agenda da assessoria</h2><button type="button" class="btn-secondary" data-advisory-dismiss>Fechar</button></div>
    <p>${manager?'Publique horários de uma hora. Horário de Brasília.':'Sessão individual de 1 hora por R$ 199,90. Horário de Brasília.'}</p>
    ${manager?'':'<section data-advisory-reservations hidden><h3>Minhas reservas</h3><div class="grid" data-advisory-reservation-list></div></section>'}
    <section data-advisory-calendar aria-label="Calendário da assessoria">
      <div style="display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:8px;text-align:center;margin-bottom:8px">
        <button type="button" class="btn-secondary" data-advisory-month="-1" aria-label="Mês anterior">‹</button>
        <strong data-advisory-month aria-live="polite"></strong>
        <button type="button" class="btn-secondary" data-advisory-month="1" aria-label="Próximo mês">›</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;text-align:center;margin-bottom:4px" aria-hidden="true"><span>Dom</span><span>Seg</span><span>Ter</span><span>Qua</span><span>Qui</span><span>Sex</span><span>Sáb</span></div>
      <div data-advisory-days style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px"></div>
      <p data-advisory-selection aria-live="polite"></p>
      ${manager?'<button type="button" class="btn-secondary" data-advisory-all>Ver todos os horários</button>':''}
      </section>
      ${manager?`<form id="mpt-advisory-publish" hidden>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px">
          <div class="field"><label for="mpt-advisory-start">Disponível das</label><input id="mpt-advisory-start" class="input" name="start" type="time" required style="min-width:0;width:100%"></div>
          <div class="field"><label for="mpt-advisory-end">Até</label><input id="mpt-advisory-end" class="input" name="end" type="time" required style="min-width:0;width:100%"></div>
        </div>
        <p class="small">O Planner publica sessões completas de 1 hora dentro do período.</p>
        <button class="btn-primary">Publicar horários</button>
      </form>`:''}
    <p role="status" data-advisory-status>Carregando horários…</p>
    <div class="grid" data-advisory-list></div>
  </div>`;
  document.body.append(dialog);
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  const status=dialog.querySelector('[data-advisory-status]');
  const list=dialog.querySelector('[data-advisory-list]');
  let loading=false;
  let slots=[];
  const reservations=dialog.querySelector('[data-advisory-reservations]');
  const reservationList=dialog.querySelector('[data-advisory-reservation-list]');
  function availableSlots(){
    return manager?slots:slots.filter(slot=>slot.status==='open');
  }
  function showSlots(day){
    const available=availableSlots();
    const visible=day?available.filter(slot=>mptAdvisoryDayKey(new Date(slot.starts_at))===day):manager?available:[];
    list.innerHTML=visible.map(slot=>mptAdvisorySlot(slot,manager,paymentId)).join('');
    status.textContent=visible.length||(!manager&&!day&&available.length)?'':day?'Nenhum horário disponível neste dia.':'Nenhum horário disponível no momento.';
  }
  function showReservations(){
    if(!reservations)return;
    const booked=slots.filter(slot=>slot.status!=='open');
    if(paymentId)booked.sort((left,right)=>Number(right.id===paymentId)-Number(left.id===paymentId));
    reservations.hidden=!booked.length;
    reservationList.innerHTML=booked.map(slot=>mptAdvisorySlot(slot,false,paymentId)).join('');
  }
  const calendar=mptAdvisoryCalendar(dialog,showSlots,manager);

  async function refresh(action='list',slotId=null,startTime=null){
    if(loading)return;
    loading=true;
    dialog.querySelectorAll('button:not([data-advisory-dismiss])').forEach(button=>button.disabled=true);
    try{
      const {data,error}=await sb.rpc('planner_advisory_agenda',{action,slot_id:slotId,start_time:startTime});
      if(error)throw error;
      slots=data;
      showReservations();
      showSlots(calendar.day);
    }catch(error){
      status.textContent=error.message||'Não foi possível atualizar a agenda. Tente novamente.';
    }finally{
      loading=false;
      dialog.querySelectorAll('button:not([data-advisory-day])').forEach(button=>button.disabled=false);
      calendar.setEntries(availableSlots());
    }
  }
  dialog.addEventListener('submit',async event=>{
    event.preventDefault();
    const values=new FormData(event.target);
    const start=values.get('start');
    const end=values.get('end');
    if(loading||!calendar?.day||!start||!end)return;
    const windowStart=new Date(calendar.day+'T'+start+':00-03:00');
    const windowEnd=new Date(calendar.day+'T'+end+':00-03:00');
    if(windowEnd-windowStart<3600000){
      status.textContent='Escolha um intervalo de pelo menos uma hora.';
      return;
    }
    loading=true;
    const submit=event.target.querySelector('button');
    submit.disabled=true;
    try{
      const {data,error}=await sb.rpc('planner_publish_advisory_window',{
        window_start:windowStart.toISOString(),window_end:windowEnd.toISOString()
      });
      if(error)throw error;
      loading=false;
      await refresh();
      status.textContent=data===1?'1 horário publicado.':data+' horários publicados.';
    }catch(error){
      status.textContent=error.message||'Não foi possível publicar os horários.';
    }finally{
      loading=false;
      submit.disabled=false;
    }
  });
  dialog.addEventListener('click',async event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.hasAttribute('data-advisory-dismiss'))dialog.close();
    if(button.hasAttribute('data-advisory-copy')){
      try{await navigator.clipboard.writeText(MPT_V5_PIX_KEY);status.textContent='Chave Pix copiada.';}
      catch{status.textContent='Copie a chave Pix exibida acima.';}
    }
    if(button.dataset.advisoryAction){
      if(button.dataset.advisoryAction==='close'&&!window.confirm('Encerrar este horário?'))return;
      await refresh(button.dataset.advisoryAction,button.dataset.advisorySlot);
    }
  });
  dialog.showModal();
  refresh();
}

document.addEventListener('click',event=>{
  if(event.target.closest('[data-open-advisory-agenda]'))mptOpenAdvisoryAgenda();
});

const mptAdvisoryBaseRender=render;
render=function(){
  mptAdvisoryBaseRender();
  const id=new URLSearchParams(location.search).get('assessoria');
  if(id&&state.session&&state.role!=='admin'&&!mptAdvisoryDeepLinkOpened){
    mptAdvisoryDeepLinkOpened=true;
    mptOpenAdvisoryAgenda(id);
  }
};

let plannerSignupsOpen=null;
const plannerSignupFields=signupFields;
signupFields=function(){
  if(plannerSignupsOpen===false)return '<p role="status">Novos cadastros estão temporariamente pausados. Se você já tem uma conta, entre normalmente.</p>';
  return plannerSignupFields();
};

function plannerSignupControl(){
  const label=plannerSignupsOpen===null?'Consultando situação…':plannerSignupsOpen?'Cadastros abertos':'Cadastros pausados';
  const button=plannerSignupsOpen===null?'':`<button type="button" class="btn-secondary" data-planner-toggle-signups>${plannerSignupsOpen?'Pausar novos cadastros':'Reabrir novos cadastros'}</button>`;
  return `<section class="card card-pad"><h2>Novos cadastros</h2><p data-planner-signup-state role="status">${label}</p>${button}</section>`;
}

document.addEventListener('click',async event=>{
  const button=event.target.closest('[data-planner-toggle-signups]');
  if(!button||plannerSignupsOpen===null)return;
  const next=!plannerSignupsOpen;
  const message=document.querySelector('[data-planner-signup-state]');
  button.disabled=true;
  try{
    const {data,error}=await sb.rpc('planner_set_signups_open',{accepting:next});
    if(error||typeof data!=='boolean')throw error||new Error('Situação inválida.');
    plannerSignupsOpen=data;
    message.textContent=data?'Cadastros abertos':'Cadastros pausados';
    button.textContent=data?'Pausar novos cadastros':'Reabrir novos cadastros';
  }catch{
    message.textContent='Não foi possível alterar os cadastros. Tente novamente.';
  }finally{
    button.disabled=false;
  }
});

(async()=>{
  try{
    const {data,error}=await sb.rpc('planner_signups_open');
    if(error||typeof data!=='boolean')return;
    plannerSignupsOpen=data;
    if((!state.session&&data===false)||document.querySelector('[data-planner-signup-state]'))render();
  }catch(error){
    console.warn('Não foi possível consultar novos cadastros.',error);
  }
})();

document.addEventListener('click',event=>{
  if(state.role!=='admin'||!event.target.closest('[data-open-couple-profiles]'))return;
  function focusClientSearch(){
    const input=document.getElementById('planner-client-search');
    if(!input)return;
    input.focus({preventScroll:true});
    input.scrollIntoView({block:'center'});
  }
  if(route()==='admin'){
    focusClientSearch();
  }else{
    window.addEventListener('hashchange',()=>requestAnimationFrame(focusClientSearch),{once:true});
    goto('admin');
  }
});

document.addEventListener('click',async event=>{
  const open=event.target.closest('[data-manage-planner-wedding]');
  const close=event.target.closest('[data-close-managed-wedding]');
  if(state.role!=='admin'||state.loading||(!open&&!close))return;
  state.loading=true;
  state.managedWeddingClientId=open?.dataset.managePlannerWedding||null;
  state.wedding=null;
  render();
  let unavailable=false;
  try{
    await loadData();
    if(open&&!state.wedding){
      unavailable=true;
      state.managedWeddingClientId=null;
      await loadData();
    }
  }catch(error){
    console.error(error);
    unavailable=true;
    state.managedWeddingClientId=null;
    state.wedding=null;
  }finally{
    state.loading=false;
    goto(plannerWeddingWorkspace()?'dashboard':'admin');
    render();
    if(unavailable)toast('Não foi possível abrir o casamento. Confira se o casal já tem um casamento cadastrado.');
  }
});
