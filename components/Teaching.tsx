import React, { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import styles from "./Teaching.module.css";

type Language = { lang: "zh" | "en" };
const photos = [["tatami","榻榻米教室裡的練習","Practice in a tatami studio"],["garden","樹蔭下的靜坐","Meditation in the shade"],["hall","團體課上的坐姿練習","Seated practice in the hall"],["stretch","小班裡的伸展練習","Stretching in a small group"],["window","窗前靜坐","A quiet moment by the window"],["floor","跟著示範，躺下練習","Following a floor exercise"]];
const links = [
  "https://www.facebook.com/share/19zcUQuusp/?mibextid=wwXIfr",
  "https://www.facebook.com/share/1528u81R8jN/?mibextid=wwXIfr",
  "https://www.facebook.com/share/1KBfgqMFjQ/?mibextid=wwXIfr",
  "https://www.facebook.com/share/p/1AJwynWJeh/?mibextid=wwXIfr"
];
const number = (n:number) => String(n).padStart(2,"0");

export function TeachingAlbum({lang}:Language) {
  const zh = lang === "zh";
  const [index,setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const start = useRef<[number,number] | null>(null);
  const label = zh ? "教學相冊" : "Teaching album";
  const caption = photos[index][zh ? 1 : 2];
  const src = "/images/teaching/" + photos[index][0] + ".webp";
  const step = (n:number) => setIndex(i => (i+n+photos.length)%photos.length);
  const swipe = {
    onTouchStart(e:React.TouchEvent) {
      const t = e.touches[0];
      start.current = e.touches.length===1 ? [t.clientX,t.clientY] : null;
    },
    onTouchEnd(e:React.TouchEvent) {
      if (!start.current) return;
      const t = e.changedTouches[0];
      const x = t.clientX-start.current[0], y=t.clientY-start.current[1];
      start.current=null;
      if (Math.abs(x)>40 && Math.abs(x)>Math.abs(y)*1.3) step(x<0?1:-1);
    }
  };
  const controls = <div className={styles.controls}>
    <button type="button" aria-label={zh?"上一張":"Previous photo"} onClick={()=>step(-1)}><ChevronLeft size={19}/></button>
    <span aria-live="polite" aria-atomic="true">{number(index+1)} / {number(photos.length)}　{caption}</span>
    <button type="button" aria-label={zh?"下一張":"Next photo"} onClick={()=>step(1)}><ChevronRight size={19}/></button>
  </div>;
  return <div className={"story-portrait "+styles.album} role="region" aria-label={label}
    onKeyDown={e=>{if(e.key==="ArrowRight" || e.key==="ArrowLeft"){e.preventDefault();step(e.key==="ArrowRight"?1:-1)}}}>
    <div className={styles.heading}><strong>{label}</strong><small>{zh?"左右滑動 · 點圖放大":"Swipe · Tap to enlarge"}</small></div>
    <button className={styles.cover} type="button" {...swipe} aria-haspopup="dialog"
      aria-label={(zh?"放大照片 ":"Enlarge photo ")+caption} onClick={()=>modal.current?.showModal()}>
      <img src={src} loading="lazy" alt={caption}/><span><Maximize2 size={17}/></span>
    </button>
    {controls}
    <div className={styles.grid}>
      {photos.map(([id,cn,en],i)=><button key={id} type="button" aria-pressed={i===index}
        aria-label={number(i+1)+" "+(zh?cn:en)} onClick={()=>setIndex(i)}>
        <img loading="lazy" src={"/images/teaching/"+id+".webp"} alt=""/>
      </button>)}
    </div>
    <dialog ref={modal} aria-label={label} className={styles.viewer} onClick={e=>{if(e.target===modal.current)modal.current?.close()}}>
      <button className={styles.close} type="button" aria-label={zh?"關閉":"Close"} onClick={()=>modal.current?.close()}><X/></button>
      <img {...swipe} src={src} alt={caption}/>
      {controls}
    </dialog>
  </div>;
}

export function FeaturedPosts({lang}:Language) {
  const zh = lang==="zh";
  return <section className={styles.posts} id="facebook" aria-labelledby="featured-posts">
    <div className={"shell "+styles.inner}>
      <h2 id="featured-posts">{zh?"Facebook 重點推薦":"Facebook highlights"}</h2>
      <div className={styles.links}>
        {links.map((url,i)=><a key={url} href={url} target="_blank" rel="noopener noreferrer">
          <span>{number(i+1)}</span>{zh?"精選貼文":"Featured post"}<ArrowUpRight size={19}/>
        </a>)}
      </div>
    </div>
  </section>;
}
