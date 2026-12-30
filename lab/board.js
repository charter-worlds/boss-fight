// The illustration reads the same coordinates the resolver uses.
const at = (x, y, art, extra = '') => '<g transform="translate('+x+' '+y+') '+extra+'">'+art+'</g>'
const text = (x,y,label,color='#fff1cf',size=14) =>
  '<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'">'+label+'</text>'
const lime = '#93ead3', red = '#ff8a65', gold = '#f9c364'
function badge(x,y,label,color) {
  const w = label.length * 8.6 + 20
  return at(x,y,'<rect x="-'+(w/2)+'" y="-14" width="'+w+'" height="24" rx="4" fill="#081b25" stroke="'+color+'"/>'+text(0,3,label,color))
}
function block(x,y,a,b,h,top,edge,front) {
  return at(x,y,`<path fill="${edge}" d="M${-a} 0l${a} ${b}v${h}l${-a} ${-b}z"/>
    <path fill="${front}" d="M0 ${b}l${a} ${-b}v${h}L0 ${b+h}z"/>
    <path fill="${top}" stroke="#0e222b" stroke-width="1.6" d="M0 ${-b}l${a} ${b}-${a} ${b}-${a} ${-b}z"/>`)
}
function man(x,y,guard) {
  const coat = guard ? '#50c1ad' : '#f29c39'
  return at(x,y,`<ellipse rx="23" ry="8" fill="#13222a" opacity=".8"/>
    <g stroke="#0a1c26" stroke-width="2.4" stroke-linejoin="round">
    <path fill="#334051" d="M-11-26l22 1 4 22-10 1-6-16-4 17-11 1z"/>
    <path fill="${coat}" d="M-14-42l10-5 14 2 6 9-6 14-19 1-7-8z"/>
    <path fill="#41474b" d="M-9-41l4-4 14 19-4 3zM-9-26h19v5H-9z"/>
    <path fill="#c98252" d="M-7-52l16-3 1 11-8 4-9-6z"/>
    <path fill="${guard?'#4a696a':'#ffc257'}" d="M-11-50q0-15 14-12 8 1 9 9l4 2-12 2-14 4z"/>
    <path stroke="#fcdea3" stroke-width="2" d="M-8-55l8-4 7 2"/>
    <path fill="${coat}" d="M-11-41q-10 1-6 14l8 3 9-8-6-6-6 4z"/>
    ${guard ? '<path fill="#427a77" d="M8-35l19-6-1 27-10 11-9-6z"/><path stroke="#9ae2cd" d="M11-28l12-4m-12 8 12-4"/><path d="M-6-30l33-15" stroke-width="5"/>' :
      '<path fill="#904728" d="M-20-24l20-4 2 14-20 4z"/><path stroke="#ffd26d" d="M-18-19l18-4"/>'}
    </g>`)
}

function yard(s, preview) {
  let art = '<rect width="860" height="440" fill="url(#water)"/>'
  for (let i=0;i<190;i++) {
    art += at(i*137%880-20,i*i*31%437,'<path d="M0 0l'+(i%46+9)+' -5" stroke="#5db9ba" opacity=".2"/>')
  }
  const point = (pos,row) => [94+pos*99+row*99,278-pos*35+row*35]
  for (let i=0;i<6;i++) {
    const [x,y] = point(i,1)
    art += block(x+49,y+26,42,15,60,'#354549','#102534','#1b3340')
    art += block(x+49,y+17,45,16,8,'#84674c','#38404a','#293944')
  }
  for (let i=5;i>=0;i--) for (let row=0;row<=1;row++) {
    const [x,y] = point(i,row)
    const top = i===5 ? '#477d72' : (i+row)%2 ? '#ac8460' : '#c7a176'
    art += block(x,y,99,35,27,top,'#564236','#644c3d')
    art += at(x,y,'<path d="M-70 0l70-25 70 25-70 25z" fill="none" stroke="#44382c" opacity=".42"/>'+
      '<path d="M-61 -8l34-12m39 42 38-13" stroke="#ffe5a7" stroke-width="2" opacity=".65"/>')
    if (i === 5) art += at(x,y,'<path d="M-24-2l23 7-20 8m25-24 24 8L6 4" fill="none" stroke="#b9f0cd" stroke-width="5"/>')
    if (i === (row ? s.config.shelter : 3)) {
      for (let k=0;k<3;k++) art += block(x-66+k*19,y-8-k*6-17,18,7,18,'#9eb7ac','#385955','#47665c')
    }
    if (row) art += text(x+18,y+60,String(i),'#cddee0',17)
  }
  for (let row=0;row<=2;row++) {
    const [x,y]=point(2,row)
    const post = x, base = y-35
    if (!s.open && row<2) art += at(post,base,'<path d="M0-15l99 35" stroke="#462e28" stroke-width="19"/><path d="M0-15l99 35" stroke="#edac46" stroke-dasharray="10 9" stroke-width="16"/>')
    art+=block(post,base-39,14,6,40,s.open?lime:gold,'#44372f','#6c5138')
  }
  art+=badge(665,49,'EXIT  5',lime)+badge(503,357,s.open?'OPEN':'GATE',s.open?lime:gold)
  const reply = preview?.reply
  const gun = at(170,82,block(0,0,60,20,24,'#6e6155','#382f2e','#303137')+
    block(0,-25,33,12,27,'#af7d5a','#704841','#443b36')+
    '<path d="M2-16l44 27" stroke="#081b25" stroke-width="12"/><path d="M2-19l44 27" stroke="#be7855" stroke-width="6"/>')
  art+=gun+badge(170,26,s.gun?'GUN  '+s.gun+'/2':'DISABLED',s.gun?red:lime)
  for (const role of ['guard','engineer']) {
    const guard = role==='guard'
    const [x,y] = point(s[role],guard?0:1)
    if (preview && preview.state[role] !== s[role]) {
      const [u,v] = point(preview.state[role],guard?0:1)
      art += '<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="#09222c" stroke-width="6"/><path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+lime+'" stroke-dasharray="6 5" stroke-width="3"/>'+at(u,v,'<ellipse rx="23" ry="10" fill="#09332e" stroke="'+lime+'" stroke-width="3"/>')
    }
    if (reply===role) art+='<path d="M216 93L'+x+' '+(y-24)+'" stroke="'+red+'" stroke-width="3" stroke-dasharray="6 6"/>'+at(x,y,'<ellipse rx="32" ry="13" fill="none" stroke="'+red+'" stroke-width="4"/>')
    art += man(x,y,guard)+badge(x,guard?y-81:y+30,(guard?'PIKE ':'ELLIS ')+s[role+'Hp']+'/2',guard?lime:gold)
  }
  return art
}

function vessel(x,y,enemy) {
  const shell = enemy ? '#ca644d' : '#d9c594'
  return at(x,y,`<g stroke="#102232" stroke-width="2">
    <path fill="url(#flame)" stroke="none" d="M-36-15l-79 7 79 6zm0 25-65 10 65 7z"/>
    <path fill="#263943" d="M-55-17l54-15 62 28-3 18-48 19-63-4z"/>
    <path fill="${shell}" d="M-52-22l38-14 75 28-47 22-66-3z"/>
    <path fill="#455863" d="M-36-23L2-29l23 13-31 11-30-5z"/>
    <path fill="#93dfd6" d="M3-25l18 10-13 4z"/>
    <path fill="${shell}" d="M-49 2l39 5 23 12-40 7-27-5zm0-28 22-11 37-1-21 12-34 6z"/>
    <path stroke="#8ffff0" stroke-width="5" d="M-52 7v12m3-44v9"/>
    <path stroke="#79523c" stroke-width="5" d="M-36 6l16 3m-14-37 15-4"/></g>`,
    enemy?'scale(.82 .82)':'')
}
function chase(s,preview) {
  let art = '<rect width="860" height="440" fill="url(#void)"/><circle cx="130" cy="565" r="294" fill="url(#planet)" stroke="#628c9e" stroke-width="4"/>'
  for(let i=1;i<210;i++) art += '<circle cx="'+(i*491%860)+'" cy="'+(i*i*53%440)+'" r="'+(i%3+.4)/2+'" fill="#fbf7e4" opacity=".62"/>'
  const gate = 752
  const x = 410+ (1-s.distance/s.config.distance)*340
  const enemy = Math.max(68,x-94-Math.max(0,s.gap)*50)
  art += at(gate,182,'<ellipse rx="44" ry="112" stroke="#45606b" stroke-width="18" fill="#193b48"/><ellipse rx="41" ry="107" stroke="#70e6d0" stroke-width="4" fill="none"/>')
  art+=badge(gate,36,'GATE  '+s.distance,lime)
  art+='<path stroke="#8ab6bf" stroke-dasharray="6 9" d="M60 280L752 182"/>'
  if (preview) {
    const end = 410+(1-preview.state.distance/s.config.distance)*340
    art+=at(end,182,'<path d="M0-46v92" stroke="'+gold+'" stroke-dasharray="4 4" stroke-width="3"/>')
  }
  if(s.tow) art+=at(x-122,288,'<path stroke="'+gold+'" stroke-width="2" d="M0 0l116-100"/>'+block(0,0,49,19,24,'#bb8250','#835335','#634436')+block(0,-7,32,13,8,'#f0b764','#765331','#a27441')+badge(0,60,'SALVAGE',gold))
  art+=vessel(enemy,213,true)+badge(enemy,150,'CUTTER '+s.cutter+'/2',red)
  art+=vessel(x,182,false)+badge(x,107,'TUG '+s.hull+'/'+s.config.hull,lime)
  art+=badge(610,383,'GAP '+Math.max(0,s.gap)+'   /   RANGE 1–3',gold)
  return art
}

export function board(lane,s,preview) {
  return `<svg viewBox="0 0 860 440" role="img" aria-label="${lane==='ground'?'Lockhouse crossing':'Tug and pursuit cutter'}" text-anchor="middle">
  <defs>
  <linearGradient id="water" x2=".45" y2=".8"><stop stop-color="#0a2533"/><stop offset="1" stop-color="#205158"/></linearGradient>
  <linearGradient id="void" x2="1" y2="1"><stop stop-color="#0a1627"/><stop offset="1" stop-color="#243a4a"/></linearGradient>
  <linearGradient id="flame"><stop stop-color="#4261a0" stop-opacity="0"/><stop offset="1" stop-color="#8afafa"/></linearGradient>
  <radialGradient id="planet" cx=".2" cy=".8" r=".85"><stop stop-color="#07101e"/><stop offset=".9" stop-color="#1b344c"/><stop offset="1" stop-color="#45677b"/></radialGradient>
  </defs>${lane==='ground'?yard(s,preview):chase(s,preview)}</svg>`
}
