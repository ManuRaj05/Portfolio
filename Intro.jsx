import React, {useEffect, useRef, useState} from 'react'
import './intro.css'

export default function Intro(){
  const dialog = useRef(null)
  const player = useRef(null)
  const [visible, setVisible] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (!visible) return
    const box = dialog.current
    const video = player.current
    let timer
    const finish = () => setVisible(false)
    const guard = () => {
      clearTimeout(timer)
      timer = setTimeout(finish, 4000)
    }
    const update = () => {
      guard()
      if (video.currentTime >= 12.45) finish()
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    reduced.addEventListener('change', finish)
    video.addEventListener('timeupdate', update)
    window.addEventListener('hashchange', finish)
    box.showModal()
    guard()
    video.play().catch(finish)
    return () => {
      clearTimeout(timer)
      video.removeEventListener('timeupdate', update)
      window.removeEventListener('hashchange', finish)
      reduced.removeEventListener('change', finish)
      video.pause()
      box.close()
    }
  }, [visible])
  if (!visible) return null
  return <dialog ref={dialog} className="site-intro" aria-label="Portfolio introduction"
      onCancel={()=>setVisible(false)}>
    <video ref={player} muted playsInline src={matchMedia('(orientation: portrait)').matches ? './intro-phone.mp4' : './intro.mp4'}
      onEnded={()=>setVisible(false)} onError={()=>setVisible(false)}/>
    <button type="button" onClick={()=>setVisible(false)}>Skip intro <span aria-hidden="true">›</span></button>
  </dialog>
}
