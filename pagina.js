{
const $=id=>document.getElementById(id);
const datos=o=>[o.tecnica,o.medidas,o.anio].filter(Boolean).join(', ');
const venta=o=>[o.estado,o.precio].filter(Boolean).join(', ');
const alt=o=>o.descripcion||'Pintura «'+o.titulo+'»';
const wa=t=>`https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(t)}`;
$('aviso').hidden=!borrador;
obras.forEach((o,i)=>{
  const b=document.createElement('button'),m=new Image(),t=document.createElement('strong'),d=document.createElement('span'),e=document.createElement('span');
  b.type='button';b.style.setProperty('--r',1);
  m.onload=()=>{b.style.setProperty('--r',(m.naturalWidth/m.naturalHeight).toFixed(3));if(m.naturalWidth<500)b.style.maxWidth=m.naturalWidth+'px'};
  m.alt=alt(o);m.loading='lazy';m.src='img/'+o.foto;
  t.textContent=o.titulo;d.textContent=datos(o);e.textContent=venta(o);e.className='est';
  b.append(m,t,d,e);b.onclick=()=>ver(i);$(o.grupo).append(b);
});
let n=0;
function ver(i){
  n=(i+obras.length)%obras.length;const o=obras[n],v=$('vi');
  v.onload=()=>v.style.setProperty('--w',v.naturalWidth*1.5+'px');
  v.src='img/'+o.foto;v.alt=alt(o);
  $('vt').textContent=o.titulo;$('vd').textContent=datos(o);$('ve').textContent=venta(o);
  $('vv').textContent=[o.texto,o.verso&&'«'+o.verso+'»'].filter(Boolean).join('\n').replaceAll('\n','\n\n');$('vv').parentNode.scrollTop=0;
  $('vf').className=o.grupo==='esculturas'?'clara':'';
  $('preg').href=contacto.whatsapp?wa('Hola, Alexander. Me interesa la obra «'+o.titulo+'».'):contacto.facebook;
  if(!$('visor').open)$('visor').showModal();
}
$('ant').onclick=()=>ver(n-1);$('sig').onclick=()=>ver(n+1);$('cerrar').onclick=()=>$('visor').close();
$('visor').onkeydown=e=>{if(e.key==='ArrowLeft')ver(n-1);if(e.key==='ArrowRight')ver(n+1)};
const link=(t,h)=>{const a=document.createElement('a');a.className='btn';a.textContent=t;a.href=h;$('links').append(a)};
if(contacto.whatsapp)link('Escribir por WhatsApp',wa('Hola, Alexander. Vi su página y quiero preguntarle por una obra.'));
if(contacto.correo)link('Enviar un correo','mailto:'+contacto.correo);
link('Ver Eco Fortunarte en Facebook',contacto.facebook);
}
