const skills = [
  ['🐓','Đá gà','Gà chưa gáy đã dậy. Chủ yếu vì có người thổi còi.'],
  ['🥣','Xóc đĩa','Tay nghề ổn định. Xóc xong tự giác rửa cả bát lẫn đĩa.'],
  ['⚽','Banh bóng','Đọc trận đấu cực nhanh, nhất là lúc xem phát lại.'],
  ['🎲','Tài xỉu','Có tài kể chuyện, anh em nghe xong cười muốn xỉu.']
]
const grid = document.querySelector('.cards')
skills.forEach(([icon,title,joke],i)=>{
  const score=[96,99,88,92][i]
  const visual=[icon+"<u>✦</u><u>✦</u>", "<span class=coins>●○●○</span><span class=bowl>"+icon+"</span>",icon,"<span class=cube>"+["⚀","⚁","⚂","⚃","⚄","⚅"].map(face=>"<span>"+face+"</span>").join("")+"</span>"][i]
  const card = document.createElement('button')
  card.className = 'card'
  card.setAttribute('aria-pressed','false')
  card.innerHTML = `<span class="flip"><span class="front"><small>0${i+1}</small><i>${visual}</i><output>${score}%</output><b>${title}</b><meter min="0" max="100" value="${score}"></meter><em>↗</em></span><span class="back"><b>${title}</b>${joke}</span></span>`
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
function activeLink(){
  const bottom=scrollY+innerHeight>=document.documentElement.scrollHeight-2
  const current=bottom?(location.hash==='#skills' && document.querySelector('#skills').getBoundingClientRect().top>=0 ? 1 : 2):document.querySelector('#skills').getBoundingClientRect().top<innerHeight*.45?1:0
  links.forEach((a,i)=>a.classList.toggle('active',i===current))
}
addEventListener('hashchange',activeLink)
addEventListener('scroll',activeLink,{passive:true})
activeLink()


