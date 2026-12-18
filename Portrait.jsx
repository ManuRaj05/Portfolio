import React, {useRef} from 'react'
import './portrait-video.css'

export default function Portrait(){
  const player = useRef(null)
  const dialog = useRef(null)
  const trigger = useRef(null)
  const armed = useRef(true)

  React.useEffect(()=>{
    function reset(e){
      if(!dialog.current.open && !trigger.current.contains(e.target)) armed.current=true
    }
    document.addEventListener("pointermove",reset)
    return ()=>document.removeEventListener("pointermove",reset)
  },[])

  const screen = useRef(null)
  const origin = useRef([0,0])
  const frame = useRef(0)
  React.useEffect(()=>()=>cancelAnimationFrame(frame.current),[])

  function draw(){
    const video=player.current, canvas=screen.current
    if(!video || !dialog.current.open) return
    frame.current=requestAnimationFrame(draw)
    if(video.readyState<2) return
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w || !h) return
    const ratio=Math.min(devicePixelRatio,1.5,1920/Math.max(w,h))
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio)
      canvas.height=Math.round(h*ratio)
    }
    const ctx=canvas.getContext('2d')
    const t=video.currentTime
    const clamp=x=>Math.max(0,Math.min(1,x))
    const smooth=x=>clamp(x)**2*(3-2*clamp(x))
    const scale=Math.min(h/720,w/Math.max(570,Math.min(1280,w/h*720)))
    const u=clamp(t/1.2),v=(u+u*u)/2
    const fromX=1150-162*v,fromY=248+132*v
    const progress=.55*v+.45*smooth((t-1.2)/1.45)
    const sx=t<1.2?fromX:985-355*smooth((t-1.2)/1.45)
    const sy=t<1.2?fromY:380
    const mix=smooth((t-2.5)/.4)
    const x=w/2+(origin.current[0]-w/2)*(1-progress)-scale*((1-mix)*sx+mix*640)
    const y=h/2+(origin.current[1]-h/2)*(1-progress)-scale*((1-mix)*sy+mix*360)
    ctx.setTransform(ratio,0,0,ratio,0,0)
    ctx.clearRect(0,0,w,h)
    ctx.fillStyle='rgba(16,13,21,'+smooth(t/1.4)+')'
    ctx.fillRect(0,0,w,h)
    ctx.save()
    if(t>=4){
      // Keep the central seal round, stretching only the outer fire.
      const fit=Math.min(w/620,h/800,Math.max(w/1280,h/720))
      const dx=200*fit,dy=190*fit
      const xs=[0,440,840,1280],ys=[0,170,550,720]
      const X=[0,w/2-dx,w/2+dx,w],Y=[0,h/2-dy,h/2+dy,h]
      for(let i=0;i<3;i++) for(let j=0;j<3;j++){
        ctx.drawImage(video,xs[i],ys[j],xs[i+1]-xs[i],ys[j+1]-ys[j],
          X[i],Y[j],X[i+1]-X[i]+.5,Y[j+1]-Y[j]+.5)
      }
    }else{
      ctx.drawImage(video,x,y,1280*scale,720*scale)
      const cx=x+sx*scale,cy=y+sy*scale
      const r=scale*(85+210*v+640*smooth((t-1.2)/1.7))
      const mask=ctx.createRadialGradient(cx,cy,r*.62,cx,cy,r)
      mask.addColorStop(0,'white')
      mask.addColorStop(1,'rgba(255,255,255,'+smooth(t/1.4)+')')
      ctx.globalCompositeOperation='destination-in'
      ctx.fillStyle=mask
      ctx.fillRect(0,0,w,h)
    }
    ctx.restore()
    canvas.style.opacity=String(smooth(t/.12)*smooth((video.duration-t)/.4))
  }

  function stop(){
    player.current.pause()
    dialog.current.close()
  }

  function play(){
    const video = player.current
    if(dialog.current.open) return
    armed.current = false
    if(!video.hasAttribute('src')) video.src = './fire-run.mp4'
    video.currentTime = 0
    const b=trigger.current.getBoundingClientRect()
    origin.current=[b.left+b.width/2,Math.max(32,Math.min(innerHeight-32,b.top+b.height*.35))]
    screen.current.style.opacity='0'
    dialog.current.showModal()
    cancelAnimationFrame(frame.current)
    draw()
    video.play().catch(error => {
      if(error.name !== 'AbortError') stop()
    })
  }

  function hover(event){
    if(event.pointerType !== 'mouse' || !armed.current ||
       matchMedia('(prefers-reduced-motion: reduce)').matches) return
    play()
  }

  return <>
    <button ref={trigger} className="photo-play" aria-label="Play fire punch animation for Manu Raj U A (flashing effects)"
      onPointerEnter={hover} onClick={play}>
      <img src="./manu.jpg" alt="Manu Raj U A"/>
    </button>
    <dialog ref={dialog} aria-label="Fire punch animation" className="photo-film"
      onClose={()=>{cancelAnimationFrame(frame.current);player.current.pause(); armed.current = false}}
      onClick={stop}>
      <canvas ref={screen} aria-hidden="true"/>
      <video ref={player} playsInline muted preload="none" onEnded={stop} onError={stop}/>
      <button type="button" aria-label="Skip animation">×</button>
    </dialog>
  </>
}

