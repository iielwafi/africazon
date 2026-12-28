const link = document.querySelector('#launch');
const output = document.querySelector('output');
function celebrate() {
  const canvas = document.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width = innerWidth, h = canvas.height = innerHeight;
  const pieces = Array.from({length:190},(_,i)=>({
    x:i%2?w:0, vx:(i%2?-1:1)*w*(.14+Math.random()*.65),
    vy:-h*(.45+Math.random()*.98),spin:Math.random()*13,
    color:['#ffcd3a','#fff4ca','#5fa7e4','#df9021'][i%4]
  }));
  const start=performance.now();
  function paint(now){
    const t=(now-start)/1000;
    ctx.clearRect(0,0,w,h);
    for(const p of pieces){
      ctx.save();
      ctx.translate(p.x+p.vx*t,h*.77+p.vy*t+.58*h*t*t);
      ctx.rotate(p.spin*t);
      ctx.fillStyle=p.color;
      ctx.fillRect(-4,-6,8*Math.cos(p.spin*t),13);
      ctx.restore();
    }
    if(t<2) requestAnimationFrame(paint);
  }
  requestAnimationFrame(paint);
}
link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  if(document.body.classList.contains('open'))return;
  document.body.classList.add('open');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(()=>location.replace(link.href),reduced?900:4600);
  function show(value){
    output.textContent=value;
    if(!reduced)output.animate?.([{opacity:0,transform:'scale(.8)'},{opacity:1,transform:'scale(1)'}],{duration:270});
  }
  if(!reduced)[3,2,1].forEach((n,i)=>setTimeout(()=>show(n),430+800*i));
  setTimeout(()=>{
    output.className='final';
    show('africazonlogistics.com');
    if(!reduced)celebrate();
  },reduced?0:2840);
});
