import React,{useState} from 'react'

const turns=[
 ['У подъезда вы впервые встретили соседа. Поздоровайтесь.','Сайн байна уу?','Здравствуйте!','С незнакомым взрослым уместна вежливая форма.','Баяртай!','Баярлалаа!'],
 ['Сайн байна уу? Намайг Бат гэдэг. Таныг хэн гэдэг вэ?','Намайг Анна гэдэг.','Меня зовут Анна.','Вставьте своё имя между Намайг и гэдэг.','Би монгол хэл сурч байна.','Арай удаан ярина уу.'],
 ['Та монгол хэл сурч байна уу?','Би монгол хэл сурч байна.','Я учу монгольский язык.','В вопросе в конце стоит уу. В ответе оно исчезает.','Баяртай!','Таныг хэн гэдэг вэ?'],
 ['Бат продолжает говорить слишком быстро. Попросите его замедлиться.','Арай удаан ярина уу.','Говорите, пожалуйста, чуть медленнее.','Арай удаан означает «чуть медленнее».','Таныг хэн гэдэг вэ?','Намайг Анна гэдэг.'],
 ['За, удаан ярья.','Баярлалаа!','Спасибо!','Сосед согласился говорить медленнее. Поблагодарите его.','Сайн байна уу?','Намайг Анна гэдэг.'],
 ['К вам подошла соседка. Вы уже поздоровались. Узнайте её имя.','Таныг хэн гэдэг вэ?','Как вас зовут?','Хэн означает «кто». Вопрос об имени запомните целиком.','Би монгол хэл сурч байна.','Баяртай!'],
 ['Намайг Сараа гэдэг. Баяртай!','Баяртай!','До свидания!','На прощание можно ответить той же фразой.','Сайн байна уу?','Арай удаан ярина уу.']
]
const translations=['','Здравствуйте! Меня зовут Бат. Как вас зовут?','Вы учите монгольский язык?','','Хорошо, буду говорить медленнее.','','Меня зовут Сараа. До свидания!']
const key='mongol-conversation-01'
function resume(){
 try{return Math.max(0,Math.min(7,parseInt(localStorage.getItem(key),10)||0))}catch{return 0}
}
export default function Conversation({go,cards}){
 const [i,set]=useState(resume)
 const [choice,select]=useState('')
 const [help,toggle]=useState(false)
 const [line,correct,ru,note,...options]=turns[i]||[]
 const done=i===turns.length
 const ok=choice===correct
 options.splice([1,0,2,1,2,0,1][i],0,correct)
 function move(n){
  try{localStorage.setItem(key,String(n))}catch{}
  set(n);select('');toggle(false);window.scrollTo(0,0)
 }
 return <main className="abc">
 <button className="back" onClick={()=>go('/learn')}>← Все уроки</button>
 <button onClick={cards}>Карточки и повторение</button>
 <p/><small>УРОК 01 · НАЧАТЬ РАЗГОВОР</small>
 <h1>{done?'Вы познакомились!':'Новые соседи'}</h1>
 {done?<section><p>Теперь попробуйте без подсказок поздороваться, назвать своё имя и узнать имя собеседника.</p>
 <details><summary>Сверить разговор</summary>{turns.map(([cue,m,r])=><div key={m}><p>{cue}</p><p><strong lang="mn">{m}</strong> — {r}</p></div>)}</details>
 <button className="primary" onClick={()=>move(0)}>Пройти диалог ещё раз</button>
 <button onClick={cards}>Отметить знакомые фразы</button></section>:<>
 <p>Вы играете за Анну. Выберите ответ по смыслу.</p>
 <progress aria-label="Пройдено реплик" max="7" value={i}/> {i+1} / 7
 <section key={i}>
 <small>{translations[i]?(i===6?'САРАА':'БАТ'):'СИТУАЦИЯ'}</small>
 <p lang={translations[i]?'mn':'ru'}><strong>{line}</strong></p>
 {translations[i]&&<details><summary>Перевод</summary><p>{translations[i]}</p></details>}
 <div className="responses">{options.map(o=><button key={o} lang="mn" disabled={ok} aria-pressed={choice===o} onClick={()=>select(o)}>{o}</button>)}</div>
 <div role="status">{ok?<><strong>{ru}</strong> {note}</>:choice?'Вы выбрали «'+turns.find(t=>t[1]===choice)[2]+'». Попробуйте другую реплику.':''}</div>
 {ok?<button className="primary" onClick={()=>move(i+1)}>{i===6?'Завершить разговор':'Дальше →'}</button>:<button onClick={()=>toggle(!help)}>{help?'Скрыть подсказку':'Подсказка'}</button>}
 {help&&!ok&&<p>Скажите по-монгольски «{ru}»</p>}
 </section></>}
 <small>Учебный диалог · Текст ожидает проверки носителем.</small></main>
}
