// Bares e botecos da cidade (bares.json): [nome, bairro, lat, lng, preço]
// preço: faixa do Google Maps em cifrões (1 = barato … 4 = muito caro; 5 fica reservado
// para casos de luxo que você queira marcar à mão). 0 = o Google não informa.
// Coordenadas conferidas no Google Maps em dez/2026 (inclui varredura do Centro Leste e do Sul da Ilha).
var BARS=[];   // preenchido a partir de bares.json (dados do Google Maps)
function carregarBares(){
  $("go").disabled=true;$("openmap").disabled=true;
  return fetch("bares.json",{cache:"no-cache"}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(d){
    BARS=d.bares.map(function(b){return[b.nome,b.bairro,b.lat,b.lng,b.preco||0,b]});   // [nome,bairro,lat,lng,preço,dados completos]
    barsLoaded=true;montarBairros();
    $("go").disabled=false;$("openmap").disabled=false;if(goKey==="go_retry"&&!pos)setGo("go");
    if(loadFailed){loadFailed=false;setMsg(null)}
    if(!BARS.length)setMsg(function(){return tx("no_bars")});
  }).catch(function(){
    loadFailed=true;setMsg(function(){return tx("load_fail")});
    $("go").disabled=false;setGo("go_retry");$("openmap").disabled=false;
  });
}
function fmtN(n){return n>=1000?(n/1000).toFixed(n>=10000?0:1).replace(".",SEP())+(LANG==="en"?"":" ")+tx("km_thousand"):String(n)}
function notaHTML(o){return o&&o.nota?'★ '+o.nota.toFixed(1).replace(".",SEP())+(o.avaliacoes?' <small>('+fmtN(o.avaliacoes)+')</small>':""):""}
// WhatsApp para contato (código do país 55 + DDD + número, só dígitos). TROQUE pelo número real.
var WHATS="5548991260817";
function decodeFlp(){return CITY.flp.split(";").map(function(seg){var v=seg.split(","),la=0,lo=0,pts=[];
  for(var i=0;i<v.length;i+=2){if(i===0){la=+v[0];lo=+v[1]}else{la+=+v[i];lo+=+v[i+1]}pts.push([la/1e4,lo/1e4])}return pts})}
var _rings=null;
function inCity(lat,lng){
  var r=CITY.regiao;
  if(!CITY.flp)return lat>r[0][0]&&lat<r[1][0]&&lng>r[0][1]&&lng<r[1][1];
  if(!_rings)_rings=decodeFlp();
  return _rings.some(function(pts){var c=false;
    for(var i=0,j=pts.length-1;i<pts.length;j=i++){
      var a=pts[i],b=pts[j];
      if((a[1]>lng)!==(b[1]>lng)&&lat<(b[0]-a[0])*(lng-a[1])/(b[1]-a[1])+a[0])c=!c}
    return c});
}
function priceLabel(p){return tx("price"+(p|0))}

var $=function(i){return document.getElementById(i)};
// ---------------- Idiomas (pt / en / es) ----------------
var I18N={"title":{"pt":"Bússola do Bar · {short}","en":"Bar Compass · {short}","es":"Brújula del Bar · {short}"},"h1":{"pt":"Bússola do Bar","en":"Bar Compass","es":"Brújula del Bar"},"sub":{"pt":"{city} · sempre apontando para a gelada mais próxima","en":"{city} · always pointing to the nearest cold one","es":"{city} · siempre apuntando a la helada más cercana"},"compass_aria":{"pt":"Bússola apontando para o bar mais próximo","en":"Compass pointing to the nearest bar","es":"Brújula apuntando al bar más cercano"},"wait":{"pt":"Aguardando localização…","en":"Waiting for location…","es":"Esperando ubicación…"},"msg_init":{"pt":"Toque em “Ativar bússola” e permita o acesso à localização e aos sensores.","en":"Tap “Enable compass” and allow access to location and sensors.","es":"Toca “Activar brújula” y permite el acceso a la ubicación y a los sensores."},"go":{"pt":"Ativar bússola","en":"Enable compass","es":"Activar brújula"},"go_retry":{"pt":"Tentar de novo","en":"Try again","es":"Intentar de nuevo"},"go_gps":{"pt":"Usar meu GPS","en":"Use my GPS","es":"Usar mi GPS"},"ori":{"pt":"Ativar sensor de direção","en":"Enable direction sensor","es":"Activar sensor de dirección"},"openmap":{"pt":"🗺️ Ver mapa dos bares","en":"🗺️ See the bar map","es":"🗺️ Ver mapa de bares"},"manual_ph":{"pt":"Ou escolha onde você está…","en":"Or choose where you are…","es":"O elige dónde estás…"},"route":{"pt":"Abrir rota no Google Maps","en":"Open route in Google Maps","es":"Abrir ruta en Google Maps"},"card_area":{"pt":" · {city}","en":" · {city}","es":" · {city}"},"ct_toggle":{"pt":"💬 Seu bar não está aqui? Contate-me","en":"💬 Your bar is not here? Contact me","es":"💬 ¿Tu bar no está aquí? Contáctame"},"ct_label":{"pt":"Nome do seu bar","en":"Your bar’s name","es":"Nombre de tu bar"},"ct_ph":{"pt":"Ex.: Nome exemplo","en":"E.g.: Example name","es":"Ej.: Nombre de ejemplo"},"ct_send":{"pt":"Enviar mensagem no WhatsApp","en":"Send a WhatsApp message","es":"Enviar mensaje por WhatsApp"},"wa_msg":{"pt":"Meu Bar \"{0}\" Não está no mapa, gostaria de conversar","en":"My bar \"{0}\" is not on the map, I would like to talk","es":"Mi bar \"{0}\" no está en el mapa, me gustaría conversar"},"map_title":{"pt":"🍺 Bares de {short}","en":"🍺 {short} bars","es":"🍺 Bares de {short}"},"map_me":{"pt":"📍 Onde estou","en":"📍 Where I am","es":"📍 Dónde estoy"},"map_close":{"pt":"✕ Fechar","en":"✕ Close","es":"✕ Cerrar"},"map_loading":{"pt":"Carregando mapa…","en":"Loading map…","es":"Cargando mapa…"},"map_fail":{"pt":"Não consegui carregar o mapa. Verifique a internet e tente de novo.","en":"Could not load the map. Check your internet and try again.","es":"No pude cargar el mapa. Revisa tu internet e inténtalo de nuevo."},"legend":{"pt":"Fora de {city} · sem bares cadastrados","en":"Outside {city} · no bars listed","es":"Fuera de {city} · sin bares registrados"},"me_here":{"pt":"Você está aqui","en":"You are here","es":"Estás aquí"},"me_manual":{"pt":"Posição aproximada (bairro escolhido)","en":"Approximate position (chosen neighborhood)","es":"Posición aproximada (barrio elegido)"},"me_title":{"pt":"Você","en":"You","es":"Tú"},"list_title":{"pt":"Bares mais próximos","en":"Nearest bars","es":"Bares más cercanos"},"list_empty":{"pt":"Ative a bússola ou escolha um bairro para ver os bares mais próximos de você.","en":"Enable the compass or choose a neighborhood to see the bars nearest to you.","es":"Activa la brújula o elige un barrio para ver los bares más cercanos."},"list_more":{"pt":"Mostrar mais","en":"Show more","es":"Mostrar más"},"list_pinned":{"pt":"A bússola está apontando para o bar que você escolheu.","en":"The compass is pointing to the bar you picked.","es":"La brújula apunta al bar que elegiste."},"list_unpin":{"pt":"Voltar ao mais próximo","en":"Back to the nearest","es":"Volver al más cercano"},"list_go":{"pt":"Rota","en":"Route","es":"Ruta"},"list_tap":{"pt":"Toque para apontar a bússola","en":"Tap to point the compass","es":"Toca para apuntar la brújula"},"pop_from":{"pt":" de você","en":" from you","es":" de ti"},"pop_cm":{"pt":"Comentários no Google","en":"Google reviews","es":"Reseñas en Google"},"pop_route":{"pt":"Como chegar →","en":"Directions →","es":"Cómo llegar →"},"pop_google":{"pt":"Ver no Google →","en":"See on Google →","es":"Ver en Google →"},"km_thousand":{"pt":"mil","en":"k","es":"mil"},"price0":{"pt":"Preço não informado no Google","en":"Price not listed on Google","es":"Precio no informado en Google"},"price1":{"pt":"Barato","en":"Cheap","es":"Barato"},"price2":{"pt":"Moderado","en":"Moderate","es":"Moderado"},"price3":{"pt":"Caro","en":"Expensive","es":"Caro"},"price4":{"pt":"Muito caro","en":"Very expensive","es":"Muy caro"},"price5":{"pt":"Luxo","en":"Luxury","es":"Lujo"},"msg_far":{"pt":"Você parece estar longe de {city}. Por enquanto só conheço os bares de lá!","en":"You seem to be far from {city}. For now I only know the bars there!","es":"Pareces estar lejos de {city}. ¡Por ahora solo conozco los bares de allí!"},"msg_arrived":{"pt":"🎉 Você chegou! Saúde!","en":"🎉 You made it! Cheers!","es":"🎉 ¡Llegaste! ¡Salud!"},"msg_manual":{"pt":"Posição aproximada (centro do bairro escolhido). Ative a bússola para usar o GPS.","en":"Approximate position (center of the chosen neighborhood). Enable the compass to use GPS.","es":"Posición aproximada (centro del barrio elegido). Activa la brújula para usar el GPS."},"msg_follow":{"pt":"Siga o ponteiro — é linha reta, então cuidado com o mar e os morros.","en":"Follow the needle — it is a straight line, so watch out for the sea and the hills.","es":"Sigue la aguja — es línea recta, así que cuidado con el mar y los cerros."},"msg_nocompass":{"pt":"Sem sensor de direção: o ponteiro aponta relativo ao norte. Gire até o N do mostrador apontar para o norte real.","en":"No direction sensor: the needle points relative to north. Turn until the N on the dial points to true north.","es":"Sin sensor de dirección: la aguja apunta respecto al norte. Gira hasta que la N del cuadrante apunte al norte real."},"msg_loadbars":{"pt":"Carregando a lista de bares…","en":"Loading the bar list…","es":"Cargando la lista de bares…"},"msg_locating":{"pt":"Buscando sua localização…","en":"Looking for your location…","es":"Buscando tu ubicación…"},"msg_nogeo":{"pt":"Este navegador não oferece geolocalização aqui. Escolha seu bairro abaixo.","en":"This browser does not offer geolocation here. Choose your neighborhood below.","es":"Este navegador no ofrece geolocalización aquí. Elige tu barrio abajo."},"msg_error":{"pt":"Erro: ","en":"Error: ","es":"Error: "},"load_fail":{"pt":"Não consegui carregar a lista de bares (bares.json). Abra o app pelo site (não como arquivo) e tente de novo.","en":"Could not load the bar list (bares.json). Open the app from the website (not as a file) and try again.","es":"No pude cargar la lista de bares (bares.json). Abre la app desde el sitio web (no como archivo) e inténtalo de nuevo."},"e1":{"pt":"A localização foi bloqueada","en":"Location was blocked","es":"La ubicación fue bloqueada"},"e1_fr":{"pt":" (esta página está aberta dentro de outro app, que pode impedir o GPS: abra o link direto no Chrome ou Safari). ","en":" (this page is open inside another app, which may block GPS: open the link directly in Chrome or Safari). ","es":" (esta página está abierta dentro de otra app, que puede impedir el GPS: abre el enlace directo en Chrome o Safari). "},"e1_nofr":{"pt":". Toque no cadeado ao lado do endereço, permita a Localização e confira se o GPS do celular está ligado. ","en":". Tap the lock next to the address, allow Location and check that your phone’s GPS is on. ","es":". Toca el candado junto a la dirección, permite la Ubicación y verifica que el GPS del celular esté encendido. "},"e3":{"pt":"A localização demorou demais. Vá para um local aberto e tente de novo. ","en":"Location took too long. Go to an open area and try again. ","es":"La ubicación tardó demasiado. Ve a un lugar abierto e inténtalo de nuevo. "},"e0":{"pt":"Não consegui obter sua localização. ","en":"Could not get your location. ","es":"No pude obtener tu ubicación. "},"e_tail":{"pt":"Você também pode escolher seu bairro abaixo.","en":"You can also choose your neighborhood below.","es":"También puedes elegir tu barrio abajo."},"ori_denied":{"pt":"Sensor de direção negado. Feche e abra a página de novo para tentar outra vez.","en":"Direction sensor denied. Close and reopen the page to try again.","es":"Sensor de dirección denegado. Cierra y abre la página para intentarlo otra vez."},"ori_fail":{"pt":"Não consegui ativar o sensor de direção neste navegador.","en":"Could not enable the direction sensor in this browser.","es":"No pude activar el sensor de dirección en este navegador."},"ori_na":{"pt":"Sensor de direção indisponível: ","en":"Direction sensor unavailable: ","es":"Sensor de dirección no disponible: "},"f_terms":{"pt":"Termos de uso e localização","en":"Terms of use and location","es":"Términos de uso y ubicación"},"f_revoke":{"pt":"Revogar consentimento","en":"Withdraw consent","es":"Revocar consentimiento"},"revoked":{"pt":"Consentimento revogado. Parei de usar sua localização e o sensor de direção. Você pode escolher um bairro abaixo ou aceitar de novo ao ativar a bússola.","en":"Consent withdrawn. I stopped using your location and direction sensor. You can choose a neighborhood below or accept again when enabling the compass.","es":"Consentimiento revocado. Dejé de usar tu ubicación y el sensor de dirección. Puedes elegir un barrio abajo o aceptar de nuevo al activar la brújula."},"nothing_to_revoke":{"pt":"Você ainda não deu consentimento; nada a revogar.","en":"You have not given consent yet; nothing to withdraw.","es":"Aún no diste tu consentimiento; no hay nada que revocar."},"declined":{"pt":"Tudo bem! Sem a sua permissão não uso o GPS nem o sensor. Você pode escolher seu bairro abaixo para ver os bares mais próximos.","en":"That’s fine! Without your permission I won’t use GPS or the sensor. You can choose your neighborhood below to see the nearest bars.","es":"¡Está bien! Sin tu permiso no uso el GPS ni el sensor. Puedes elegir tu barrio abajo para ver los bares más cercanos."},"cs_title":{"pt":"Antes de usar sua localização","en":"Before using your location","es":"Antes de usar tu ubicación"},"cs_body":{"pt":"<p>Para apontar para o bar mais próximo, este app usa:</p><ul><li><b>Sua localização (GPS)</b> enquanto a página estiver aberta;</li><li><b>O sensor de direção</b> (bússola) do aparelho.</li></ul><p>Sua posição é usada <b>só no seu aparelho</b> para calcular distância e direção. Nós <b>não a enviamos nem a guardamos</b>. Ao abrir o mapa, o navegador pede imagens a servidores de terceiros (Esri/OpenStreetMap), que recebem seu IP e a área vista no mapa. Você pode revogar quando quiser, no rodapé da página.</p>","en":"<p>To point to the nearest bar, this app uses:</p><ul><li><b>Your location (GPS)</b> while the page is open;</li><li><b>The direction sensor</b> (compass) of your device.</li></ul><p>Your position is used <b>only on your device</b> to compute distance and direction. We <b>do not send or store it</b>. When you open the map, your browser requests images from third-party servers (Esri/OpenStreetMap), which receive your IP and the area shown on the map. You can withdraw consent at any time in the page footer.</p>","es":"<p>Para apuntar al bar más cercano, esta app usa:</p><ul><li><b>Tu ubicación (GPS)</b> mientras la página esté abierta;</li><li><b>El sensor de dirección</b> (brújula) del dispositivo.</li></ul><p>Tu posición se usa <b>solo en tu dispositivo</b> para calcular distancia y dirección. <b>No la enviamos ni la guardamos</b>. Al abrir el mapa, tu navegador pide imágenes a servidores de terceros (Esri/OpenStreetMap), que reciben tu IP y el área vista en el mapa. Puedes revocar cuando quieras en el pie de la página.</p>"},"cs_chk":{"pt":"Li e aceito os Termos de uso e localização.","en":"I have read and accept the Terms of use and location.","es":"Leí y acepto los Términos de uso y ubicación."},"cs_ok":{"pt":"Aceitar e continuar","en":"Accept and continue","es":"Aceptar y continuar"},"cs_no":{"pt":"Agora não","en":"Not now","es":"Ahora no"},"cs_link":{"pt":"Ler os Termos completos","en":"Read the full Terms","es":"Leer los Términos completos"},"tiles_fail":{"pt":"Nenhum servidor de mapa respondeu. Tente de novo mais tarde.","en":"No map server responded. Try again later.","es":"Ningún servidor de mapas respondió. Inténtalo de nuevo más tarde."},"search_ph":{"pt":"Buscar bar ou bairro…","en":"Search bar or neighborhood…","es":"Buscar bar o barrio…"},"search_clear":{"pt":"Limpar busca","en":"Clear search","es":"Borrar búsqueda"},"nb_open":{"pt":"📋 Bares mais próximos","en":"📋 Nearest bars","es":"📋 Bares más cercanos"},"nb_close":{"pt":"✕ Fechar","en":"✕ Close","es":"✕ Cerrar"},"search_none":{"pt":"Nenhum bar encontrado","en":"No bar found","es":"Ningún bar encontrado"},"no_bars":{"pt":"Ainda não há bares cadastrados em {city}. Conhece algum? Use o botão de contato abaixo!","en":"There are no bars listed in {city} yet. Know any? Use the contact button below!","es":"Aún no hay bares registrados en {city}. ¿Conoces alguno? ¡Usa el botón de contacto de abajo!"},"cs_age":{"pt":"Tenho 18 anos ou mais.","en":"I am 18 or older.","es":"Tengo 18 años o más."},"drink":{"pt":"🍺 Beba com moderação. Venda e consumo de bebida alcoólica são proibidos para menores de 18 anos.","en":"🍺 Drink responsibly. Sale and consumption of alcohol are prohibited for people under 18.","es":"🍺 Bebe con moderación. La venta y el consumo de alcohol están prohibidos para menores de 18 años."},"drink_short":{"pt":"Beba com moderação · Proibido para menores de 18 anos","en":"Drink responsibly · Not for people under 18","es":"Bebe con moderación · Prohibido para menores de 18 años"}};
var LANGS=["pt","en","es"],LANG="pt",mem={};
var nbAuto=false,CONSENT_V=2,msgFn=null,goKey="go",pinned=null,listN=10,ranked=[],pendingCb=null,loadFailed=false,legendEl=null,barsLoaded=false;
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return mem[k]||null}}
function lsSet(k,v){mem[k]=v;try{localStorage.setItem(k,v)}catch(e){}}
function lsDel(k){delete mem[k];try{localStorage.removeItem(k)}catch(e){}}
function tx(k){var o=I18N[k],r=o?(o[LANG]||o.pt):k;for(var i=1;i<arguments.length;i++)r=r.replace("{"+(i-1)+"}",arguments[i]);return r.replace(/\{city\}/g,CITY.nome).replace(/\{short\}/g,CITY.curto)}
function SEP(){return LANG==="en"?".":","}
function detectLang(){
  var u=(String(typeof location!=="undefined"?location.search:"").match(/[?&]lang=(pt|en|es)\b/)||[])[1];
  if(u)return u;
  var s=lsGet("bdb_lang");if(LANGS.indexOf(s)>=0)return s;
  var n=String((typeof navigator!=="undefined"&&navigator.language)||"pt").slice(0,2).toLowerCase();
  return LANGS.indexOf(n)>=0?n:"pt";
}
function setMsg(f){msgFn=f;showMsg()}
function showMsg(){$("msg").textContent=msgFn?msgFn():tx("msg_init")}
function setGo(k){goKey=k;$("go").textContent=tx(k)}
// ---------------- Consentimento (LGPD) ----------------
function hasConsent(){var v=lsGet("bdb_consent");if(!v)return false;try{return JSON.parse(v).v===CONSENT_V}catch(e){return false}}
function autoOri(){return typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission!=="function"}
function withConsent(cb){
  if(hasConsent())return cb();
  pendingCb=cb;$("cs_chk").checked=false;$("cs_age").checked=false;$("cs_ok").disabled=true;$("consent").hidden=false;
}
function revoke(){
  if(!hasConsent()){setMsg(function(){return tx("nothing_to_revoke")});return}
  lsDel("bdb_consent");
  if(wid!==null){try{navigator.geolocation.clearWatch(wid)}catch(e){}wid=null}
  window.removeEventListener("deviceorientationabsolute",onOri,true);window.removeEventListener("deviceorientation",onOri,true);
  pos=null;best=null;src=null;ranked=[];heading=null;hasCompass=false;oriAsked=false;pinned=null;
  $("ori").hidden=true;$("go").hidden=false;setGo("go");$("manual").value="";
  clearMe();renderCard();renderList();setMsg(function(){return tx("revoked")});
}

var R=Math.PI/180,pos=null,src=null,heading=null,shown=0,hasCompass=false,best=null,oriAsked=false,wid=null;
function wrap(a){return((a%360)+540)%360-180}            // ângulo em (-180,180] sem erro com negativos
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}

(function(){var t=$("ticks"),s="";for(var i=0;i<72;i++){var a=i*5;
 s+='<line x1="100" y1="10" x2="100" y2="'+(a%30===0?18:14)+'" transform="rotate('+a+' 100 100)"/>'}t.innerHTML=s})();

function geo(lat,lng,blat,blng){
  var f1=lat*R,f2=blat*R,dl=(blng-lng)*R,dp=(blat-lat)*R;
  var h=Math.sin(dp/2)*Math.sin(dp/2)+Math.cos(f1)*Math.cos(f2)*Math.sin(dl/2)*Math.sin(dl/2);
  var y=Math.sin(dl)*Math.cos(f2),x=Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(dl);
  return{d:2*6371000*Math.asin(Math.sqrt(h)),brg:(Math.atan2(y,x)/R+360)%360};
}
function ranking(lat,lng){
  return BARS.map(function(x,i){var g=geo(lat,lng,x[2],x[3]);return{bar:x,i:i,d:g.d,brg:g.brg}}).sort(function(a,b){return a.d-b.d});
}
function nearest(lat,lng){return ranking(lat,lng)[0]||null}
function fmt(m){return m<1000?Math.round(m)+" m":(m/1000).toFixed(m<10000?2:1).replace(".",SEP())+" km"}
function priceHTML(p){var s="";if(!p)return "";for(var i=1;i<=5;i++)s+='<span class="'+(i<=p?"on":"off")+'">$</span>';return s}
function routeURL(b,d){return "https://www.google.com/maps/dir/?api=1&destination="+b[2]+","+b[3]+"&travelmode="+(d!=null&&d<2000?"walking":"driving")}

function updateMsg(){
  if(!best)return;
  setMsg(function(){
    if(!best)return tx("msg_init");
    if(best.d>40000)return tx("msg_far");
    if(src==="gps"&&best.d<30)return tx("msg_arrived");
    if(src==="manual")return tx("msg_manual");
    return hasCompass?tx("msg_follow"):tx("msg_nocompass");
  });
}
function pinnedBest(){var g=geo(pos.latitude,pos.longitude,pinned[2],pinned[3]);return{bar:pinned,d:g.d,brg:g.brg}}
function onPos(p,source){
  src=source||"gps";
  pos={latitude:p.coords.latitude,longitude:p.coords.longitude,accuracy:p.coords.accuracy||null};
  ranked=ranking(pos.latitude,pos.longitude);
  best=pinned?pinnedBest():ranked[0];
  renderCard();renderList();
  updateMsg();
  updateMe();
  if(!nbAuto){nbAuto=true;try{if(window.matchMedia&&window.matchMedia("(min-width:900px)").matches&&window.nbOpen)window.nbOpen(true)}catch(e){}}
}
function renderCard(){
  if(!best){$("dist").textContent="—";$("name").textContent=tx("wait");$("area").textContent="";$("price").hidden=true;$("route").hidden=true;return}
  $("dist").textContent=fmt(best.d);
  $("name").textContent=best.bar[0];
  $("area").textContent=best.bar[1]+tx("card_area");
  $("price").hidden=false;
  var nt=notaHTML(best.bar[5]);
  $("price").innerHTML=priceHTML(best.bar[4])+(best.bar[4]?" ":"")+'<span style="font-weight:400;font-size:.8rem;color:var(--mut);letter-spacing:0">'+esc(priceLabel(best.bar[4]))+'</span>'+(nt?' <span class="nt">'+nt+'</span>':"");
  $("route").hidden=false;
  $("route").href=routeURL(best.bar,best.d);
}
function renderList(){
  var ul=$("blist");
  $("pinned").hidden=!pinned;
  if(!ranked.length||!pos){ul.innerHTML="";$("bempty").hidden=false;$("bmore").hidden=true;return}
  $("bempty").hidden=true;
  var h="";
  ranked.slice(0,listN).forEach(function(r){
    var b=r.bar,nt=notaHTML(b[5]),sel=pinned?pinned===b:r===ranked[0];
    h+='<li><button type="button" class="bi2'+(sel?" sel":"")+'" data-k="'+r.i+'" title="'+esc(tx("list_tap"))+'"><div class="l1"><span>'+esc(b[0])+'</span><span>'+fmt(r.d)+'</span></div>'+
      '<div class="l2">'+esc(b[1])+(nt?' · <span class="nt">'+nt+'</span>':"")+(b[4]?' · <span class="on">'+"$".repeat(b[4])+'</span>':"")+'</div></button>'+
      '<a class="go" target="_blank" rel="noopener" href="'+routeURL(b,r.d)+'" aria-label="'+esc(tx("list_go"))+'" title="'+esc(tx("list_go"))+'">➜</a></li>';
  });
  ul.innerHTML=h;
  $("bmore").hidden=listN>=ranked.length;
}
function onErr(e){
  setGo("go_retry");$("go").hidden=false;
  if(pos&&src==="gps"&&e.code===3)return;   // já temos posição; um atraso isolado não é erro
  var fr=false;try{fr=window.self!==window.top}catch(x){fr=true}
  var code=e.code;
  setMsg(function(){
    var m=code===1?tx("e1")+(fr?tx("e1_fr"):tx("e1_nofr")):code===3?tx("e3"):tx("e0");
    return m+tx("e_tail");
  });
}
function screenAngle(){
  try{if(screen.orientation&&typeof screen.orientation.angle==="number")return screen.orientation.angle}catch(e){}
  return typeof window.orientation==="number"?window.orientation:0;
}
function onOri(e){
  var h=null;
  if(typeof e.webkitCompassHeading==="number")h=e.webkitCompassHeading;
  else if((e.absolute||e.type==="deviceorientationabsolute")&&e.alpha!=null)h=360-e.alpha;
  if(h==null)return;
  heading=((h+screenAngle())%360+360)%360;       // corrige celular deitado (paisagem)
  if(!hasCompass){hasCompass=true;$("ori").hidden=true;updateMsg()}
}
function frame(){
  shown+=wrap(-(heading||0)-shown)*0.15;
  $("dial").setAttribute("transform","rotate("+shown+" 100 100)");
  // o ponteiro está dentro do mostrador, então basta girá-lo pelo rumo do bar
  $("needle").setAttribute("transform","rotate("+(best?best.brg:0)+" 100 100)");
  requestAnimationFrame(frame);
}

// Escolha manual: usa o centro dos bares de cada bairro (não a posição de um bar)
function montarBairros(){
  var acc={},order=[],s=$("manual");
  s.length=1;s.options[0].textContent=tx("manual_ph");   // mantém só a primeira opção (placeholder)
  BARS.forEach(function(b){if(!acc[b[1]]){acc[b[1]]={la:0,ln:0,n:0};order.push(b[1])}acc[b[1]].la+=b[2];acc[b[1]].ln+=b[3];acc[b[1]].n++});
  order.sort(function(a,b){return a.localeCompare(b,"pt-BR")}).forEach(function(k){
    var o=document.createElement("option"),c=acc[k];
    o.value=(c.la/c.n).toFixed(5)+","+(c.ln/c.n).toFixed(5);o.textContent=k;s.appendChild(o);
  });
  s.onchange=function(){
    if(!s.value)return;
    if(wid!==null){navigator.geolocation.clearWatch(wid);wid=null}   // senão o GPS sobrescreve a escolha
    $("go").hidden=false;setGo("go_gps");
    var v=s.value.split(",");onPos({coords:{latitude:+v[0],longitude:+v[1]}},"manual");
  };
}

function startOri(){
  window.addEventListener("deviceorientationabsolute",onOri,true);
  window.addEventListener("deviceorientation",onOri,true);
}
function askOri(){withConsent(doAskOri)}
function doAskOri(){
  try{
    if(typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function"){
      DeviceOrientationEvent.requestPermission().then(function(r){
        if(r==="granted"){startOri();$("ori").hidden=true}else setMsg(function(){return tx("ori_denied")});
      }).catch(function(){setMsg(function(){return tx("ori_fail")})});
    }else{startOri();$("ori").hidden=true}
  }catch(e){var em=e.message;setMsg(function(){return tx("ori_na")+em})}
}
function goLoc(){
  if(!barsLoaded){setMsg(function(){return tx("msg_loadbars")});carregarBares();return}
  if(!BARS.length){setMsg(function(){return tx("no_bars")});return}
  withConsent(startLoc);
}
function startLoc(){
  setMsg(function(){return tx("msg_locating")});$("manual").value="";
  try{
    if(!navigator.geolocation){setMsg(function(){return tx("msg_nogeo")});return}
    if(wid!==null)navigator.geolocation.clearWatch(wid);
    wid=navigator.geolocation.watchPosition(function(p){
      onPos(p,"gps");$("go").hidden=true;
      if(!hasCompass&&!oriAsked)$("ori").hidden=false;
    },onErr,{enableHighAccuracy:false,maximumAge:5000,timeout:30000});
  }catch(e){var em=e.message;setMsg(function(){return tx("msg_error")+em})}
}

// ---------------- Mapa ----------------
var map=null,meMarker=null,meCircle=null,leafletState=0; // 0 não carregado, 1 carregando, 2 pronto, 3 erro
function loadLeaflet(cb){
  if(leafletState===2)return cb();
  if(leafletState===1)return;
  leafletState=1;
  var css=document.createElement("link");css.rel="stylesheet";
  css.href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";document.head.appendChild(css);
  var js=document.createElement("script");js.src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
  js.onload=function(){
    // Agrupamento de bares próximos (ex.: Centro Leste). Se não carregar, o mapa funciona sem ele.
    var cl=document.createElement("link");cl.rel="stylesheet";
    cl.href="https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/MarkerCluster.min.css";document.head.appendChild(cl);
    var mc=document.createElement("script");mc.src="https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/leaflet.markercluster.min.js";
    mc.onload=mc.onerror=function(){leafletState=2;cb()};
    document.head.appendChild(mc);
  };
  js.onerror=function(){leafletState=3;$("mapmsg").setAttribute("data-i","map_fail");$("mapmsg").textContent=tx("map_fail")};
  document.head.appendChild(js);
}
function legendHTML(){return '<i style="background:#6b7280;opacity:.7"></i>'+esc(tx("legend"))}
function clearMe(){if(map){if(meMarker)map.removeLayer(meMarker);if(meCircle)map.removeLayer(meCircle)}meMarker=null;meCircle=null}
function popupHTML(b){
  var p=b[4],o=b[5]||{},extra="",cm="";
  if(pos){var g=geo(pos.latitude,pos.longitude,b[2],b[3]);extra=" · "+fmt(g.d)+tx("pop_from")}
  (o.comentarios||[]).slice(0,2).forEach(function(c){
    c=typeof c==="string"?c:(c[LANG]||c.pt||c.en||"");
    if(!c)return;
    c=c.length>150?c.slice(0,147).replace(/\s+\S*$/,"")+"…":c;cm+='<blockquote>“'+esc(c)+'”</blockquote>'});
  return '<div class="pop"><h3>'+esc(b[0])+'</h3><div class="bz">'+esc(b[1])+extra+'</div>'+
    (notaHTML(o)?'<div class="nt">'+notaHTML(o)+'</div>':"")+
    '<div class="pr">'+priceHTML(p)+'</div><div class="pl">'+esc(priceLabel(p))+'</div>'+
    (cm?'<div class="cm"><div class="cmh">'+esc(tx("pop_cm"))+'</div>'+cm+'</div>':"")+
    '<a href="'+routeURL(b,pos?geo(pos.latitude,pos.longitude,b[2],b[3]).d:null)+'" target="_blank" rel="noopener">'+esc(tx("pop_route"))+'</a>'+
    (o.google_place_id?' &nbsp; <a href="https://www.google.com/maps/place/?q=place_id:'+encodeURIComponent(o.google_place_id)+'" target="_blank" rel="noopener">'+esc(tx("pop_google"))+'</a>':"")+'</div>';
}
// Servidores de mapa, em ordem. Se um bloquear ou falhar, o app passa sozinho para o próximo.
// (O OpenStreetMap.org bloqueia pedidos sem "Referer", por exemplo quando o HTML é aberto como arquivo.)
var OSM='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
// Obs.: CARTO passou a exigir chave de API (devolve imagens com marca d'água), por isso saiu da lista.
var TILES=[
  {url:"https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",opt:{maxZoom:19,attribution:'Tiles &copy; <a href="https://www.esri.com">Esri</a> — Esri, HERE, Garmin, OpenStreetMap'}},
  {url:"https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png",opt:{subdomains:"abc",maxZoom:19,attribution:OSM+' · HOT / OSM France'}},
  {url:"https://tile.openstreetmap.org/{z}/{x}/{y}.png",opt:{maxZoom:19,referrerPolicy:"strict-origin-when-cross-origin",attribution:OSM}}
];
var tileLayer=null;
function addTiles(i){
  if(i>=TILES.length){setMsg(function(){return tx("tiles_fail")});return}
  if(tileLayer)map.removeLayer(tileLayer);
  var ok=0,bad=0,t=TILES[i];
  var layer=L.tileLayer(t.url,t.opt);tileLayer=layer;
  layer.on("tileload",function(){ok++});
  layer.on("tileerror",function(){if(tileLayer!==layer)return;bad++;if(!ok&&bad>=4)addTiles(i+1)});   // vários erros sem nenhum sucesso → troca
  layer.addTo(map);
}
function buildMap(){
  $("mapmsg").remove();
  map=L.map("map",{zoomControl:true,minZoom:10,maxBounds:CITY.regiao,maxBoundsViscosity:1.0}).setView(CITY.centro,CITY.zoom);
  addTiles(0);
  // Fora de Florianópolis: fundo cinza (anel externo com "buracos" no formato da cidade) + linha de contorno
  if(CITY.flp){
    var cidade=decodeFlp();
    L.polygon([[[-85,-180],[-85,180],[85,180],[85,-180]]].concat(cidade),
      {stroke:false,fillColor:"#6b7280",fillOpacity:.55,interactive:false}).addTo(map);
    cidade.forEach(function(r){L.polygon(r,{color:"#c2410c",weight:2,dashArray:"6 4",fill:false,interactive:false}).addTo(map)});
    var lg=L.control({position:"bottomleft"});
    lg.onAdd=function(){var d=L.DomUtil.create("div","legend");legendEl=d;d.innerHTML=legendHTML();return d};
    lg.addTo(map);
  }
  group=L.markerClusterGroup?L.markerClusterGroup({maxClusterRadius:40,disableClusteringAtZoom:18,spiderfyOnMaxZoom:true,showCoverageOnHover:false,
    iconCreateFunction:function(c){return L.divIcon({className:"",html:'<div class="cl"><span>🍺</span>'+c.getChildCount()+'</div>',iconSize:[46,46],iconAnchor:[23,23]})}}):L.layerGroup();
  BARS.forEach(function(b){
    var icon=L.divIcon({className:"beer",html:'<div class="bi">🍺</div><div class="bl">'+esc(b[0])+'</div>',iconSize:[110,44],iconAnchor:[55,14],popupAnchor:[0,-12]});
    var m=L.marker([b[2],b[3]],{icon:icon,title:b[0]});
    group.addLayer(m);
    m.bindPopup(function(){return popupHTML(b)},{maxWidth:280,maxHeight:340});
    markers.push({m:m,b:b,w:Math.min(110,b[0].length*6+6)});
  });
  group.addTo(map);
  if(group.on)group.on("animationend spiderfied unspiderfied",placeLabels);
  map.on("zoomend moveend",placeLabels);placeLabels();
  updateMe(true);
}
var centerNext=true; // centraliza no usuário na primeira posição recebida com o mapa aberto
// Mostra o nome embaixo de cada 🍺, pulando só os nomes que ficariam por cima de outros
var markers=[],group=null;
function placeLabels(){
  if(!map)return;
  var b=map.getBounds().pad(0.2),used=[];
  markers.forEach(function(o){
    var el=o.m.getElement();if(!el)return;var lb=el.querySelector(".bl");if(!lb)return;
    var ll=o.m.getLatLng();
    if(!b.contains(ll)){lb.style.visibility="hidden";return}
    var pt=map.latLngToLayerPoint(ll),r={x1:pt.x-o.w/2,x2:pt.x+o.w/2,y1:pt.y+14,y2:pt.y+28};
    var hit=used.some(function(u){return r.x1<u.x2&&r.x2>u.x1&&r.y1<u.y2&&r.y2>u.y1});
    lb.style.visibility=hit?"hidden":"visible";
    if(!hit)used.push(r);
  });
}
function updateMe(center){
  if(!map||!pos)return;
  if(centerNext){center=true;centerNext=false}
  var ll=[pos.latitude,pos.longitude];
  if(!meMarker){
    meMarker=L.marker(ll,{icon:L.divIcon({className:"",html:'<div class="me"></div>',iconSize:[18,18],iconAnchor:[9,9]}),zIndexOffset:1000,title:tx("me_title")}).addTo(map).bindPopup(tx("me_here"));
  }else meMarker.setLatLng(ll);
  meMarker.setPopupContent(src==="manual"?tx("me_manual"):tx("me_here"));
  if(pos.accuracy){
    if(!meCircle)meCircle=L.circle(ll,{radius:pos.accuracy,color:"#2563eb",weight:1,fillOpacity:.1,interactive:false}).addTo(map);
    else meCircle.setLatLng(ll).setRadius(pos.accuracy);
  }else if(meCircle){map.removeLayer(meCircle);meCircle=null}
  if(center){if(inCity(pos.latitude,pos.longitude))map.setView(ll,best&&best.d<1500?16:15);else map.setView(CITY.centro,CITY.zoom)}   // fora da cidade: mostra a cidade toda
}
function openMap(){
  $("mapwrap").hidden=false;document.body.style.overflow="hidden";
  if(hasConsent()&&!pos&&wid===null&&src!=="manual")goLoc();
  loadLeaflet(function(){if(!map)buildMap();else{map.invalidateSize();updateMe(false)}});
}
$("openmap").addEventListener("click",openMap);
$("mapclose").addEventListener("click",function(){$("mapwrap").hidden=true;document.body.style.overflow=""});
$("mecenter").addEventListener("click",function(){
  if(pos&&map)updateMe(true);
  else{centerNext=true;goLoc()}
});

// Busca de bares no mapa (nome ou bairro, sem acento)
(function(){
  var inp=$("sq"),ul=$("sres"),clr=$("sclr"),act=-1;if(!inp||!ul)return;
  function nz(t){return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
  function hide(){ul.hidden=true;ul.innerHTML="";act=-1;inp.setAttribute("aria-expanded","false")}
  function mark(t,ws){   // destaca os trechos achados (a busca ignora acentos; nz mantém o mesmo comprimento)
    var n=nz(t);if(n.length!==t.length)return esc(t);var on=new Array(t.length+1).join("0").split("");
    ws.forEach(function(w){var i=n.indexOf(w);while(i>=0){for(var k=0;k<w.length;k++)on[i+k]="1";i=n.indexOf(w,i+w.length)}});
    var o="",open=false;
    for(var i=0;i<t.length;i++){var c=on[i]==="1";if(c&&!open){o+="<mark>";open=true}else if(!c&&open){o+="</mark>";open=false}o+=esc(t[i])}
    return o+(open?"</mark>":"");
  }
  function items(){return ul.querySelectorAll("li[data-k]")}
  function setAct(i){var l=items();if(!l.length)return;act=(i+l.length)%l.length;
    [].forEach.call(l,function(e,k){e.classList.toggle("act",k===act);e.setAttribute("aria-selected",k===act)});l[act].scrollIntoView({block:"nearest"})}
  function show(){
    var raw=inp.value,q=nz(raw).trim();clr.hidden=!raw;
    if(!q){hide();return}
    var ws=q.split(/\s+/),r=markers.filter(function(o){var h=nz(o.b[0]+" "+o.b[1]);return ws.every(function(w){return h.indexOf(w)>=0})});
    r.sort(function(a,b){var x=nz(a.b[0]).indexOf(q)===0?0:1,y=nz(b.b[0]).indexOf(q)===0?0:1;return x-y||a.b[0].localeCompare(b.b[0])});
    ul.innerHTML=r.length?r.slice(0,8).map(function(o){var i=markers.indexOf(o),d=o.b[5]||{},extra="";
      if(d.nota)extra=" · ★ "+String(d.nota.toFixed?d.nota.toFixed(1):d.nota).replace(".",SEP());
      var dist=pos?'<span class="sd">'+fmt(geo(pos.latitude,pos.longitude,o.b[2],o.b[3]).d)+'</span>':"";
      return '<li data-k="'+i+'" role="option"><span class="si">🍺</span><span class="st"><b>'+mark(o.b[0],ws)+'</b><small>'+mark(o.b[1],ws)+esc(extra)+'</small></span>'+dist+'</li>'}).join(""):'<li class="none">'+esc(tx("search_none"))+'</li>';
    ul.hidden=false;inp.setAttribute("aria-expanded","true");act=-1;if(r.length)setAct(0);
  }
  function pick(i){
    var o=markers[i];if(!o||!map)return;
    hide();inp.value=o.b[0];clr.hidden=false;inp.blur();
    var ll=o.m.getLatLng();
    if(group&&group.zoomToShowLayer){map.setView(ll,Math.max(map.getZoom(),17));group.zoomToShowLayer(o.m,function(){o.m.openPopup()})}
    else{map.setView(ll,17);o.m.openPopup()}
  }
  function clear(){inp.value="";clr.hidden=true;hide()}
  inp.setAttribute("role","combobox");inp.setAttribute("aria-controls","sres");inp.setAttribute("aria-expanded","false");
  inp.addEventListener("input",show);
  inp.addEventListener("focus",show);
  inp.addEventListener("keydown",function(e){
    if(e.key==="Escape"){clear()}
    else if(e.key==="ArrowDown"){if(ul.hidden)show();else setAct(act+1);e.preventDefault()}
    else if(e.key==="ArrowUp"){setAct(act-1);e.preventDefault()}
    else if(e.key==="Enter"){var l=items();if(l[act])pick(+l[act].getAttribute("data-k"));e.preventDefault()}
  });
  clr.addEventListener("click",function(){clear();inp.focus()});
  ul.addEventListener("mousedown",function(e){e.preventDefault()});
  ul.addEventListener("click",function(e){var li=e.target.closest("li[data-k]");if(li)pick(+li.getAttribute("data-k"))});
  document.addEventListener("click",function(e){if(!$("mapsearch").contains(e.target))hide()});
  $("mapclose").addEventListener("click",clear);
})();

(function(){
  var t=$("cttoggle"),panel=$("ctpanel"),inp=$("ctname"),a=$("wasend");
  function url(){var n=inp.value.trim();
    return "https://wa.me/"+WHATS+"?text="+encodeURIComponent(tx("wa_msg",n))}
  function sync(){var ok=inp.value.trim().length>0;a.classList.toggle("off",!ok);if(ok)a.href=url();else a.removeAttribute("href")}
  t.addEventListener("click",function(){var open=panel.hidden;panel.hidden=!open;t.setAttribute("aria-expanded",open);if(open){inp.focus();panel.scrollIntoView({block:"center",behavior:"smooth"})}});
  inp.addEventListener("input",sync);
  a.addEventListener("click",function(e){if(!inp.value.trim()){e.preventDefault();inp.focus()}});
  sync();
})();
$("go").addEventListener("click",goLoc);
$("ori").addEventListener("click",function(){oriAsked=true;askOri()});
if(hasConsent()&&autoOri())startOri();   // sem aceite, nenhum sensor é lido
function applyLang(){
  var d=document,each=function(sel,f){[].forEach.call(d.querySelectorAll(sel),f)};
  d.documentElement.lang={pt:"pt-BR",en:"en",es:"es"}[LANG];
  d.title=tx("title");
  each("[data-i]",function(e){e.textContent=tx(e.getAttribute("data-i"))});
  each("[data-h]",function(e){e.innerHTML=tx(e.getAttribute("data-h"))});
  each("[data-ph]",function(e){e.placeholder=tx(e.getAttribute("data-ph"))});
  each("[data-aria]",function(e){e.setAttribute("aria-label",tx(e.getAttribute("data-aria")))});
  each("#langs button",function(b){b.setAttribute("aria-pressed",b.getAttribute("data-l")===LANG?"true":"false")});
  $("cE").textContent=LANG==="pt"?"L":"E";$("cW").textContent=LANG==="en"?"W":"O";
  $("termlink").href="../termos.html?lang="+LANG;$("cs_terms").href="../termos.html?lang="+LANG;
  $("maplang").textContent="🌐 "+LANG.toUpperCase();
  setGo(goKey);
  if($("manual").options&&$("manual").options.length)$("manual").options[0].textContent=tx("manual_ph");
  showMsg();renderCard();renderList();
  if(legendEl)legendEl.innerHTML=legendHTML();
  markers.forEach(function(o){if(o.m.isPopupOpen&&o.m.isPopupOpen())o.m.setPopupContent(popupHTML(o.b))});
  if(map&&pos)updateMe(false);
}
function setLang(l){if(LANGS.indexOf(l)<0)return;LANG=l;lsSet("bdb_lang",l);applyLang()}
(function(){
  [].forEach.call(document.querySelectorAll("#langs button"),function(b){b.addEventListener("click",function(){setLang(b.getAttribute("data-l"))})});
  function csSync(){$("cs_ok").disabled=!($("cs_chk").checked&&$("cs_age").checked)}
  $("cs_chk").addEventListener("change",csSync);$("cs_age").addEventListener("change",csSync);
  $("cs_ok").addEventListener("click",function(){
    if(!$("cs_chk").checked||!$("cs_age").checked)return;
    lsSet("bdb_consent",JSON.stringify({v:CONSENT_V,t:new Date().toISOString(),l:LANG,adult:true}));
    $("consent").hidden=true;
    if(autoOri())startOri();
    var cb=pendingCb;pendingCb=null;if(cb)cb();
  });
  $("cs_no").addEventListener("click",function(){$("consent").hidden=true;pendingCb=null;setMsg(function(){return tx("declined")})});
  $("revoke").addEventListener("click",revoke);
  $("maplang").addEventListener("click",function(){setLang(LANGS[(LANGS.indexOf(LANG)+1)%LANGS.length])});
  function nb(open){$("nearby").classList.toggle("open",open);$("nbback").classList.toggle("show",open);$("nbback").hidden=!open;$("nbtoggle").setAttribute("aria-expanded",open?"true":"false")}
  window.nbOpen=nb;
  $("nbtoggle").addEventListener("click",function(){nb(!$("nearby").classList.contains("open"))});
  $("nbclose").addEventListener("click",function(){nb(false)});
  $("nbback").addEventListener("click",function(){nb(false)});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&$("nearby").classList.contains("open"))nb(false)});
  $("unpin").addEventListener("click",function(){pinned=null;if(pos){best=ranked[0];renderCard();renderList();updateMsg()}});
  $("bmore").addEventListener("click",function(){listN+=10;renderList()});
  $("blist").addEventListener("click",function(e){
    var t=e.target;
    while(t&&t!==this&&!(t.getAttribute&&t.getAttribute("data-k")!==null))t=t.parentNode;
    if(!t||t===this||!pos)return;
    pinned=BARS[+t.getAttribute("data-k")];
    best=pinnedBest();renderCard();renderList();updateMsg();
    if(window.scrollTo&&!(window.matchMedia&&window.matchMedia("(min-width:900px)").matches))window.scrollTo({top:0,behavior:"smooth"});
  });
})();
frame();
LANG=detectLang();
applyLang();
carregarBares();
