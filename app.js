const skills = [
  ['rooster','Đá gà','Gà chưa gáy đã dậy. Chủ yếu vì có người thổi còi.'],
  ['bowl','Xóc đĩa','Tay nghề ổn định. Xóc xong tự giác rửa cả bát lẫn đĩa.'],
  ['ball','Banh bóng','Đọc trận đấu cực nhanh, nhất là lúc xem phát lại.'],
  ['dice','Tài xỉu','Có tài kể chuyện, anh em nghe xong cười muốn xỉu.']
]
const grid = document.querySelector('.cards')
skills.forEach(([icon,title,joke],i)=>{
  const score=[96,99,88,92][i]
  const visual = icon==='dice'
    ? '<span class="cube">'+[1,2,6,5,3,4].map(n=>'<span class="face">'+Array.from({length:9},(_,j)=>'<u class="'+['','4','08','048','0268','02468','023568'][n].includes(j)+'"></u>').join('')+'</span>').join('')+'</span>'
    : '<img class="art" src="'+icon+'.svg" alt="">'
  const card = document.createElement('button')
  card.className = 'card'
  card.style.setProperty('--delay',i*70+'ms')
  card.setAttribute('aria-pressed','false')
  card.innerHTML = `<span class="flip"><span class="front"><small>0${i+1}</small><i class="${icon}" aria-hidden="true">${visual}</i><output>${score}%</output><b>${title}</b><span class="track" style="--score:${score}%"></span><em>↗</em></span><span class="back"><b>${title}</b>${joke}</span></span>`
  function sync(){
    const open = card.getAttribute('aria-pressed')==='true'
    card.setAttribute('aria-label',open ? title+'. '+joke : title+' '+score+'%')
  }
  sync()
  card.onclick=()=>{
    card.setAttribute('aria-pressed',card.getAttribute('aria-pressed')!=='true')
    sync()
  }
  grid.append(card)
})
const motion = matchMedia('(prefers-reduced-motion: reduce)')
document.querySelectorAll('.scene,.card').forEach(el=>{
  el.onpointermove=e=>{
    if(motion.matches || e.pointerType==='touch') return
    const r=el.getBoundingClientRect()
    el.style.setProperty('--x', (0.5-(e.clientY-r.top)/r.height)*17+'deg')
    el.style.setProperty('--y', ((e.clientX-r.left)/r.width-0.5)*19+'deg')
  }
  el.onpointerleave=()=>{el.style.removeProperty('--x');el.style.removeProperty('--y')}
})
const modal=document.querySelector('dialog')
document.querySelector('.photo').onclick=()=>modal.showModal()
modal.onclick=()=>modal.close()
const links=[...document.querySelectorAll('nav a')]
const panels=[...document.querySelectorAll('main>section')]
function activeLink(){
  const offset=document.querySelector('header').offsetHeight + 16
  const bottom=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2
  let index=panels.findLastIndex(section=>section.getBoundingClientRect().top<=offset)
  if(bottom && (location.hash!=='#skills' || panels[1].getBoundingClientRect().top<0)) index=2
  links.forEach((a,i)=>{
    const active=Math.max(0,index)===i
    a.classList.toggle('active',active)
    if(active) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
addEventListener('scroll',activeLink,{passive:true})
addEventListener('resize',activeLink)
addEventListener('hashchange',activeLink)
activeLink()
