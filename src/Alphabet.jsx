import React,{useState} from 'react'
import './alphabet.css'

const letters = 'АБВГДЕЁЖЗИЙКЛМНОӨПРСТУҮФХЦЧШЩЪЫЬЭЮЯ'
const examples = [
 'автобус|автобус','буудал|остановка, станция','вагон|вагон','гэр|дом, юрта','дэлгүүр|магазин',
 'ес|девять','ёс|обычай','жимс|фрукты','зам|дорога','их|много','сайн|хороший',
 'кофе|кофе','лууван|морковь','мах|мясо','ногоо|овощи','орц|подъезд, вход','өдөр|день',
 'пицца|пицца','ресторан|ресторан','сүү|молоко','талх|хлеб','ус|вода','үнэ|цена',
 'фото|фото','хоол|еда','цай|чай','чихэр|конфета, сахар','шөл|суп','борщ|борщ',
 'явъя|пойдём','номын|книги (чего?)','морь|лошадь','эм|лекарство','юу|что','явах|идти, ехать'
]
const units = [
 ['Прочитать вывеску','В монгольской кириллице 35 букв. Две из них новые для тех, кто читает по-русски. Начните со знакомых очертаний. В слове автобус найдите букву В, а в слове зам — З. З в начале слова звучит близко к «дз», Ж в жимс — к «дж».',
 'автобус · автобус|зам · дорога|жимс · фрукты',
 ['Какое слово вы ищете над лотком с фруктами?','жимс','зам','автобус'],
 ['Вставьте первую букву в _ам («дорога»).','з']],
 ['О или Ө','У Ө внутри овала есть перекладина. Найдите её в слове шөл. Перекладина меняет букву и может изменить смысл всего слова.',
 'ор · кровать|өр · долг|шөл · суп',
 ['В гостинице вы ищете слово «кровать».','ор','өр','шөл'],
 ['В меню написано «ш_л» (суп). Введите пропущенную букву или всё слово.','шөл']],
 ['У или Ү','У буквы Ү нижняя черта идёт прямо вниз. У буквы У хвостик уходит влево. На бутылке воды ищите У. Сравните два слова, которые отличаются только первой буквой.',
 'ус · вода|үс · волосы|үнэ · цена',
 ['Какое слово указывает цену товара?','үнэ','ус','үс'],
 ['Напишите «вода» по-монгольски.','ус']],
 ['Долгие гласные','Две одинаковые гласные подряд часто обозначают один долгий звук. Произнесите его слитно. В цас и цаас от длины зависит смысл. В слове сүү нужны две Ү.',
 'цас · снег|цаас · бумага|сүү · молоко|хоол · еда',
 ['Как в меню написано «еда»?','хоол','шөл','сүү'],
 ['Вы покупаете молоко. Напишите это слово.','сүү']],
 ['Чай и приветствие','В сочетании ай переходите от а к й в одном слоге. Сравните окончания цай и сайн. В приветствии уу пишется отдельно. Знаки Ъ и Ь встречаются внутри и в конце слов, например явъя и морь. Отдельного слога они не образуют.',
 'цай · чай|сайн · хороший|Сайн байна уу? · Здравствуйте!',
 ['Какую строку вы выберете, чтобы поздороваться?','Сайн байна уу?','Сүү байна уу?','Цай байна уу?'],
 ['Напишите слово «чай».','цай']],
 ['За столиком','Вы уже можете прочитать часть меню. Чтобы спросить, есть ли напиток, поставьте его название перед байна уу? Запомните целую фразу. Теперь попробуйте сделать заказ без образца.',
 'Цай байна уу? · Есть чай?|Ус өгөөч. · Дайте, пожалуйста, воды.',
 ['Вы хотите узнать, есть ли молоко.','Сүү байна уу?','Цай байна уу?','Сайн байна уу?'],
 ['Дополните просьбу «___ өгөөч», чтобы получить стакан воды.','ус'],
 ['Найдите в меню суп.','шөл','цай','сүү'],
 ['Дополните просьбу «___ өгөөч» одним словом, чтобы получить чай.','цай']]
]
const key='mongol-alphabet-v2'
function read(){
 try {
  const n=Number(localStorage.getItem(key))
  if(Number.isInteger(n)&&n>=0&&n<=units.length)return n
 }catch{}
 return 0
}
function Guide(){
 const [i,pick]=useState(0)
 const [word,meaning]=examples[i].split('|')
 return <details className="abcGuide"><summary>Алфавит · 35 букв с примерами</summary>
 <p>Выберите букву. Ф, Щ и ряд других букв чаще встречаются в заимствованиях.</p>
 <div className="abcGrid">{[...letters].map((l,n)=><button key={l} aria-pressed={i===n} onClick={()=>pick(n)}>{l}{l.toLowerCase()}</button>)}</div>
 <p aria-live="polite"><strong lang="mn">{[...word].map((l,n)=>l===letters[i].toLowerCase()?<mark key={n}>{l}</mark>:l)}</strong> — {meaning}</p></details>
}
export default function AlphabetLesson({go}){
 const field=React.useRef(null)
 const [passed,save]=useState(read)
 const [i,set]=useState(passed)
 const [q,phase]=useState(0)
 const [value,type]=useState('')
 const [state,check]=useState('')
 const [hint,reveal]=useState(false)
 function move(n,p=0){
  set(n);phase(p);type('');check('');reveal(false)
  window.scrollTo(0,0)
 }
 if(i===units.length)return <main className="abc"><small>УРОК 00 · 6 ИЗ 6</small><h1>Вы прочитали меню</h1>
 <p>Попробуйте без подсказки поздороваться, спросить про чай и попросить воды.</p>
 <details><summary>Сверить реплики</summary><p lang="mn">Сайн байна уу? Цай байна уу? Ус өгөөч.</p></details>
 <button className="primary" onClick={()=>go('/learn/01')}>Дальше · Начать разговор →</button>
 <button onClick={()=>move(0)}>Повторить урок</button><Guide/></main>
 const [title,body,lines,...tasks]=units[i]
 const [prompt,answer,...others]=tasks[q-1]||[]
 const choices=[...others]
 choices.splice((i+q)%3,0,answer)
 const ok=state==='ok'
 function edit(letter){
  const input=field.current
  let start=input.selectionStart
  const end=input.selectionEnd
  if(!letter && start===end) start=Math.max(0,start-1)
  type(value.slice(0,start)+letter+value.slice(end))
  check('')
  requestAnimationFrame(()=>input.setSelectionRange(start+letter.length,start+letter.length))
 }
 function submit(v){
  const clean=v.normalize().replace(/[\u200b-\u200d\ufeff]/g,'').trim().toLowerCase()
  if(!others.length && answer==='шөл' && ['ө','шөл'].includes(clean))v=answer

  type(v);check(v.normalize().trim().toLowerCase()===answer.toLowerCase()?'ok':'wrong')
 }
 function next(){
  if(q<tasks.length)return move(i,q+1)
  const n=Math.max(passed,i+1)
  save(n)
  try{localStorage.setItem(key,String(n))}catch{}
  move(i+1)
 }
 return <main className="abc">
 <button className="back" onClick={()=>go('/learn')}>← Все уроки</button>
 <div className="abcSteps">{units.map(([name],n)=><button key={name} title={name} aria-label={name} aria-current={i===n?'step':undefined} disabled={n>passed} onClick={()=>move(n)}>{n<passed?'✓ ':''}{n+1}</button>)}</div>
 <small>АЛФАВИТ · ШАГ {i+1} ИЗ 6 · {q?'ЗАДАНИЕ '+q+' ИЗ '+tasks.length:'РАЗБОР'}</small>
 <h1>{title}</h1>
 <section key={i+'-'+q}>
 {!q?<><p>{body}</p>{lines.split('|').map(line=>{
 const [mn,ru]=line.split(' · ')
 return <div className="abcLine" key={mn}><b lang="mn">{mn}</b><span>{ru}</span></div>
 })}</>:<>
 <p>{prompt}</p>
 {others.length?choices.map(c=><button key={c} lang="mn" disabled={ok} aria-pressed={value===c} onClick={()=>submit(c)}>{c}</button>):
 <form onSubmit={e=>{e.preventDefault();if(!ok)submit(value)}}>
 <input ref={field} spellCheck={false} aria-label="Ответ на монгольском" autoComplete="off" disabled={ok} value={value} onChange={e=>{type(e.target.value);check('')}}/>
 {!ok&&<><div>{[...'зшосөуүлцай'].map(l=><button type="button" key={l} onClick={()=>edit(l)}>{l}</button>)}<button type="button" aria-label="Стереть букву" onClick={()=>edit('')}>⌫</button></div>
 <button className="primary" disabled={!value.trim()}>Проверить</button></>}
 </form>}
 <div role="status">{ok?'Верно! '+answer:state==='wrong'?'Попробуйте ещё раз. '+(others.length?'Сверьте значение с разбором.':answer==='шөл'?'В середине нужна Ө с перекладиной. Можно ввести только её.':'Проверьте каждую букву и длину гласной.') :''}</div>
 {!ok&&<><button onClick={()=>move(i)}>К разбору</button><button onClick={()=>reveal(!hint)}>{hint?'Скрыть':'Показать ответ'}</button>{hint&&!ok&&<p>Ответ для сверки — {answer}</p>}</>}
 </>}
 {(!q||ok)&&<button className="primary" onClick={next}>{!q?'К практике':q<tasks.length?'Дальше':i===5?'Завершить урок':'Следующий шаг'} →</button>}
 </section><Guide/><p className="abcNote">Практика чтения и письма. Звуковые подсказки приблизительны. Озвучка пока недоступна.</p>
 </main>
}
