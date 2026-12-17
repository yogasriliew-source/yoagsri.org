import React from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const themes = {
  zh: ["死亡恐懼","胎中設定","靈魂伴侶","同胞多胎","平衡父母","愚愛替代","親子錯位","不敬自懲","無限眷戀","心碎關係","物慾上癮","親人死亡","地球之旅","心靈債主","回歸一體"],
  en: ["Fear of death","Prenatal patterns","Soulmates","Siblings and multiple births","Finding balance between parents","Taking on another’s burdens out of love","Parent–child role reversal","Self-punishment for perceived disrespect","Lingering attachment","Heartbreak","Compulsive material desires","Loss of a loved one","The journey on Earth","Spiritual debts","Returning to oneness"]
};
const services = {
  zh: [
    ["課題探索", "從一段對話或一次難以做出的決定開始，梳理當時的感受、需要與習慣性的反應。"],
    ["元晨宮引導冥想", "跟隨語音引導，在想像中走進一座屬於你的居所，留意浮現的畫面與感受。"],
    ["花精療癒", "從最近常出現的情緒出發，一起認識花精的象徵意義，作為日常自我觀察的提醒。"]
  ],
  en: [
    ["Exploring a life theme", "Revisit a conversation or a difficult decision. Notice what you felt, what you needed and how you responded."],
    ["Yuan Chen Gong meditation", "With gentle guidance, imagine walking through a home of your own and notice the images and feelings that arise."],
    ["Flower essences", "Explore the symbolic meanings of flower essences in relation to recent emotions, as a prompt for everyday reflection."]
  ]
};

export default function LifeDynamics({lang}: {lang: "zh" | "en"}) {
  const zh = lang === "zh";
  return (
    <section id="life-dynamics" lang={zh ? "zh-Hant" : "en"} aria-labelledby="life-title">
      <div className="shell section-pad ld-grid">
        <div>
          <div className="eyebrow">{zh ? "LIFE DYNAMICS  /  一對一個案" : "ONE-TO-ONE SESSIONS"}</div>
          <h2 id="life-title">{zh ? "人生動力" : "Life Dynamics"}</h2>
          <p className="ld-question">{zh ? "明明想說「不」，為什麼最後又答應了？" : "Why do I keep saying yes when I want to say no?"}</p>
          <p>{zh ? "人生動力透過 15 個生命課題，陪你看見自己在家庭、親密關係與生活中反覆出現的模式。你不需要先選好課題，帶著一件最近放在心上的事來，就可以開始。" : "Life Dynamics uses 15 themes to explore patterns in family life, relationships and everyday choices. You don’t need to pick a theme in advance. Bring one situation that’s been on your mind."}</p>
          <details>
            <summary>{zh ? "探索人生的 15 大課題" : "Explore the 15 life themes"}<ChevronDown size={18} aria-hidden="true"/></summary>
            <ol>{themes[lang].map(item => <li key={item}>{item}</li>)}</ol>
            <small>{zh ? "課題名稱取自《人生動力療法》。" : "Themes adapted from 《人生動力療法》."}</small>
          </details>
        </div>
        <div className="ld-book">
          <h3>{zh ? "與 Yoga Sri 預約個案" : "Book a session with Yoga Sri"}</h3>
          <p>{zh ? "我們會先聊聊你的需要，再一起選擇適合的方式。" : "We’ll begin by discussing what you need and choose an approach together."}</p>
          <dl>{services[lang].map(([title,description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
          {[[60,180],[90,250]].map(([minutes,fee]) => {
            const label = zh ? minutes + " 分鐘" : minutes + " minutes";
            const msg = zh ? `你好 Yoga Sri，我想預約人生動力一對一個案（${label}，RM${fee}），請問近期有哪些時段？` : `Hi Yoga Sri, I’d like to book a one-to-one Life Dynamics session (${label}, RM${fee}). What times are available?`;
            return <a key={minutes} href={"https://wa.me/60126725549?text=" + encodeURIComponent(msg)} target="_blank" rel="noreferrer">
              <span>{label} · RM{fee}</span><span>WhatsApp <ArrowUpRight size={16} aria-hidden="true"/></span>
            </a>;
          })}
          <small>{zh ? "選擇時長後，請在 WhatsApp 送出訊息。雙方確認時段後，預約才成立。" : "Choose a duration and send the WhatsApp message. Your booking is confirmed once we agree on a time."}</small>
          <small>{zh ? "個案以自我探索為主，無法取代醫療或心理治療。" : "Sessions support self-reflection and do not replace medical care or psychotherapy."}</small>
        </div>
      </div>
      <style jsx>{`
        #life-dynamics{background:var(--cream);color:var(--green)}
        .ld-grid{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(26px,6vw,90px);align-items:start}
        h2{font:500 clamp(40px,5vw,66px)/1.22 var(--serif);margin:18px 0 26px}
        p,dd,li{font:400 16px/1.8 var(--sans);color:#48594d;margin:0}
        .ld-question,h3{font:500 clamp(23px,2vw,30px)/1.5 var(--serif);margin:0 0 12px;color:var(--green)}
        details{border-block:1px solid #cccabb;margin-top:28px;padding:0 0 2px}
        summary,a,a span{display:flex;align-items:center;justify-content:space-between;gap:6px}
        summary{list-style:none;cursor:pointer;font-weight:600;padding:18px 0}
        summary::-webkit-details-marker{display:none}
        details[open] summary :global(svg){transform:rotate(180deg)}
        ol{columns:2;padding:0;margin:0;list-style:decimal inside}
        li{break-inside:avoid;margin-bottom:6px}
        li::marker{color:#856342}
        .ld-book{background:var(--white);border-radius:22px;padding:clamp(20px,3.2vw,46px)}
        dl{margin:22px 0 26px}
        dt{font-weight:600;margin:14px 0 4px}
        dd{font-size:15px}
        a{background:var(--green);color:white;border-radius:30px;padding:15px 20px;margin:10px 0;font-size:15px;text-decoration:none}
        a:hover{background:#435f4a}
        a span+span{font-size:13px}
        small{display:block;font:400 13px/1.65 var(--sans);margin:12px 0;color:#59665c}
        @media(max-width:820px){.ld-grid{grid-template-columns:1fr}}
        @media(max-width:520px){ol:lang(en){columns:1}a{padding:14px 12px;font-size:14px}a span+span{font-size:12px}}
        @media(max-width:370px){a{flex-wrap:wrap;justify-content:center;column-gap:16px}}
      `}</style>
    </section>
  );
}
