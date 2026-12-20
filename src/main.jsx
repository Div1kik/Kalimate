import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Home, GraduationCap, Music2, Target, Settings, Languages, Play, Pause, RotateCcw, Mic, MicOff, Volume2, CheckCircle2, Star, Trophy, ChevronRight, ChevronLeft, Sparkles, Heart, Timer, BookOpen, Headphones, X } from 'lucide-react';
import './style.css';

const KEYS = [
  { note:'D', degree:2, octave:6, midi:86 }, { note:'B', degree:7, octave:5, midi:83 },
  { note:'G', degree:5, octave:5, midi:79 }, { note:'E', degree:3, octave:5, midi:76 },
  { note:'C', degree:1, octave:5, midi:72 }, { note:'A', degree:6, octave:4, midi:69 },
  { note:'F', degree:4, octave:4, midi:65 }, { note:'D', degree:2, octave:4, midi:62 },
  { note:'C', degree:1, octave:4, midi:60 }, { note:'E', degree:3, octave:4, midi:64 },
  { note:'G', degree:5, octave:4, midi:67 }, { note:'B', degree:7, octave:4, midi:71 },
  { note:'D', degree:2, octave:5, midi:74 }, { note:'F', degree:4, octave:5, midi:77 },
  { note:'A', degree:6, octave:5, midi:81 }, { note:'C', degree:1, octave:6, midi:84 },
  { note:'E', degree:3, octave:6, midi:88 }
];
const SONGS = [
  {id:'twinkle', title:{ru:'Мерцай, звёздочка',en:'Twinkle, Twinkle Little Star'}, level:1, bpm:76, notes:[60,60,67,67,69,69,67,65,65,64,64,62,62,60], degrees:['1','1','5','5','6','6','5','4','4','3','3','2','2','1']},
  {id:'ode', title:{ru:'Ода к радости',en:'Ode to Joy'}, level:1, bpm:88, notes:[64,64,65,67,67,65,64,62,60,60,62,64,64,62,62], degrees:['3','3','4','5','5','4','3','2','1','1','2','3','3','2','2']},
  {id:'mary', title:{ru:'У Мэри был ягнёнок',en:'Mary Had a Little Lamb'}, level:1, bpm:84, notes:[64,62,60,62,64,64,64,62,62,64,67,67], degrees:['3','2','1','2','3','3','3','2','2','3','5','5']},
  {id:'happy-birthday', title:{ru:'С днём рождения',en:'Happy Birthday'}, level:1, bpm:90, notes:[67,67,69,67,72,71,67,67,69,67,74,72,67,67,79,76,72,71,69,77,77,76,72,74,72], degrees:['5','5','6','5','1','7','5','5','6','5','2','1','5','5','5','3','1','7','6','4','4','3','1','2','1']},
  {id:'jingle-bells', title:{ru:'Jingle Bells',en:'Jingle Bells'}, level:1, bpm:110, notes:[64,64,64,64,64,64,64,67,60,62,64,65,65,65,65,65,64,64,64,64,64,62,62,64,62,67], degrees:['3','3','3','3','3','3','3','5','1','2','3','4','4','4','4','4','3','3','3','3','3','2','2','3','2','5']},
  {id:'frere-jacques', title:{ru:'Братец Жак',en:'Frère Jacques'}, level:1, bpm:92, notes:[60,62,64,60,60,62,64,60,64,65,67,64,65,67,67,69,67,65,64,60,67,69,67,65,64,60], degrees:['1','2','3','1','1','2','3','1','3','4','5','3','4','5','5','6','5','4','3','1','5','6','5','4','3','1']},
  {id:'london-bridge', title:{ru:'Лондонский мост',en:'London Bridge Is Falling Down'}, level:1, bpm:100, notes:[67,69,67,65,64,65,67,64,65,67,67,69,67,65,64,65,67,64,67,65,64,62,60], degrees:['5','6','5','4','3','4','5','3','4','5','5','6','5','4','3','4','5','3','5','4','3','2','1']},
  {id:'row-row-boat', title:{ru:'Плыви, плыви, лодочка',en:'Row, Row, Row Your Boat'}, level:1, bpm:88, notes:[60,60,60,62,64,64,62,64,65,67,72,72,72,67,67,67,64,64,64,60,60,60,67,65,64,62,60], degrees:['1','1','1','2','3','3','2','3','4','5','1','1','1','5','5','5','3','3','3','1','1','1','5','4','3','2','1']},
  {id:'hot-cross-buns', title:{ru:'Горячие булочки',en:'Hot Cross Buns'}, level:1, bpm:84, notes:[64,62,60,64,62,60,60,60,60,60,60,60,62,62,62,62,64,62,60], degrees:['3','2','1','3','2','1','1','1','1','1','1','1','2','2','2','2','3','2','1']},
  {id:'when-saints', title:{ru:'Когда святые маршируют',en:'When the Saints Go Marching In'}, level:1, bpm:104, notes:[60,64,65,67,60,64,65,67,60,64,65,67,64,60,64,62,60,60,64,67,67,65,64,60], degrees:['1','3','4','5','1','3','4','5','1','3','4','5','3','1','3','2','1','1','3','5','5','4','3','1']},
  {id:'amazing-grace', title:{ru:'О дивная благодать',en:'Amazing Grace'}, level:1, bpm:76, notes:[67,72,76,72,76,74,72,69,67,67,72,76,72,76,79,76,72,69,67], degrees:['5','1','3','1','3','2','1','6','5','5','1','3','1','3','5','3','1','6','5']}
];
const LESSONS = [
  {title:{ru:'Знакомство с калимбой',en:'Meet your kalimba'}, desc:{ru:'Узнай, как устроен инструмент и как извлекать чистый звук.',en:'Learn the instrument and how to make a clear tone.'}, body:{ru:'Держи калимбу двумя руками. Большие пальцы находятся над металлическими язычками. Слегка нажми на край язычка и отпусти его — не бей по нему. Начни с центрального C (До).',en:'Hold the kalimba with both hands. Keep your thumbs above the tines. Gently push and release the end of a tine; do not hit it. Start with the middle C.'}, key:8, task:[60]},
  {title:{ru:'Находим ноты',en:'Find the notes'}, desc:{ru:'Освой центральные ноты и чередование язычков.',en:'Learn the central notes and alternating tines.'}, body:{ru:'Ноты расположены от центра к краям поочерёдно: вправо, влево, вправо, влево. Попробуй сыграть C–D–E–F–G–A–B–C.',en:'Notes alternate outward from the center: right, left, right, left. Try playing C–D–E–F–G–A–B–C.'}, key:8, task:[60,62,64,65,67,69,71,72]},
  {title:{ru:'Первый ритм',en:'Your first rhythm'}, desc:{ru:'Сыграй короткую последовательность в ровном темпе.',en:'Play a short sequence in a steady tempo.'}, body:{ru:'Считай равномерно: раз, два, три, четыре. Сыграй C–E–G–E, оставляя одинаковый промежуток между нотами.',en:'Count steadily: one, two, three, four. Play C–E–G–E, keeping equal space between notes.'}, key:8, task:[60,64,67,64]}
];
const TXT = {
 ru:{home:'Главная',learn:'Обучение',songs:'Мелодии',practice:'Практика',settings:'Настройки',hello:'Привет, музыкант!',subtitle:'Твой маленький шаг к большой музыке',streak:'Дней практики',minutes:'Минут сегодня',level:'Уровень',start:'Продолжить обучение',instrument:'Твоя калимба',tap:'Нажми на язычок, чтобы услышать ноту',tuner:'Тюнер',tunerDesc:'Настрой инструмент с помощью микрофона',lessons:'Уроки для начинающих',songsTitle:'Мелодии для тебя',practiceTitle:'Свободная практика',bpm:'Темп',startTimer:'Старт',stop:'Стоп',micStart:'Включить микрофон',micStop:'Выключить микрофон',permission:'Разреши доступ к микрофону. Для браузера нужен HTTPS или localhost.',listening:'Слушаю… сыграй один язычок',waiting:'Жду звук',tooLow:'Ниже ноты',tooHigh:'Выше ноты',inTune:'Отлично! В строе',next:'Далее',back:'Назад',done:'Урок завершён!',lessonDone:'Урок пройден',play:'Слушать',reset:'Сбросить',language:'Язык',ru:'Русский',en:'English',about:'О KaliMate',offline:'Можно использовать офлайн после первого открытия.',progress:'Твой прогресс',notes:'Ноты',tryIt:'Попробуй сыграть',check:'Сыграй ноту',correct:'Верно!',wrong:'Попробуй ещё раз',songTip:'Выбери мелодию и нажимай ноты по очереди.',noMic:'Микрофон недоступен в этом режиме. Открой сайт по HTTPS или установи APK.',save:'Прогресс сохраняется на этом устройстве.'},
 en:{home:'Home',learn:'Learn',songs:'Songs',practice:'Practice',settings:'Settings',hello:'Hello, musician!',subtitle:'A little step towards big music',streak:'Practice days',minutes:'Minutes today',level:'Level',start:'Continue learning',instrument:'Your kalimba',tap:'Tap a tine to hear its note',tuner:'Tuner',tunerDesc:'Tune your instrument using the microphone',lessons:'Beginner lessons',songsTitle:'Songs for you',practiceTitle:'Free practice',bpm:'Tempo',startTimer:'Start',stop:'Stop',micStart:'Enable microphone',micStop:'Disable microphone',permission:'Allow microphone access. Browser mode requires HTTPS or localhost.',listening:'Listening… play one tine',waiting:'Waiting for sound',tooLow:'Note is flat',tooHigh:'Note is sharp',inTune:'Great! In tune',next:'Next',back:'Back',done:'Lesson complete!',lessonDone:'Lesson completed',play:'Listen',reset:'Reset',language:'Language',ru:'Русский',en:'English',about:'About KaliMate',offline:'Available offline after the first visit.',progress:'Your progress',notes:'Notes',tryIt:'Try playing',check:'Play the note',correct:'Correct!',wrong:'Try again',songTip:'Choose a song and tap the notes in order.',noMic:'Microphone is unavailable here. Open over HTTPS or install the APK.',save:'Progress is saved on this device.'}
};
function App(){
 const [lang,setLang]=useState(localStorage.getItem('km-lang')||'ru');
 const [tab,setTab]=useState('home');
 const [played,setPlayed]=useState(Number(localStorage.getItem('km-played')||0));
 const [completed,setCompleted]=useState(JSON.parse(localStorage.getItem('km-done')||'[]'));
 const [selectedSong,setSelectedSong]=useState(SONGS[0]);
 const [songIndex,setSongIndex]=useState(0);
 const [lessonIndex,setLessonIndex]=useState(0);
 const [lessonStep,setLessonStep]=useState(0);
 const [bpm,setBpm]=useState(80);
 const [metronome,setMetronome]=useState(false);
 const [tunerOn,setTunerOn]=useState(false);
 const [detected,setDetected]=useState(null);
 const [micError,setMicError]=useState('');
 const [toast,setToast]=useState('');
 const audioRef=useRef(null), timerRef=useRef(null), micRef=useRef(null), rafRef=useRef(null);
 const t=TXT[lang], name=n=>typeof n==='string'?n:n[lang];
 const todayCount=played;
 useEffect(()=>{localStorage.setItem('km-lang',lang)},[lang]);
 useEffect(()=>{localStorage.setItem('km-played',String(played))},[played]);
 useEffect(()=>{localStorage.setItem('km-done',JSON.stringify(completed))},[completed]);
 useEffect(()=>{if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});},[]);
 useEffect(()=>()=>{clearInterval(timerRef.current); stopMic();},[]);
 function audio(){ if(!audioRef.current) audioRef.current=new (window.AudioContext||window.webkitAudioContext)(); if(audioRef.current.state==='suspended')audioRef.current.resume(); return audioRef.current; }
 function playMidi(midi){
   try{
    const ctx=audio(), now=ctx.currentTime, freq=440*Math.pow(2,(midi-69)/12);
    const osc=ctx.createOscillator(), gain=ctx.createGain(), overtone=ctx.createOscillator(), og=ctx.createGain();
    osc.type='sine'; osc.frequency.value=freq; overtone.type='sine'; overtone.frequency.value=freq*2.01;
    gain.gain.setValueAtTime(.0001,now); gain.gain.exponentialRampToValueAtTime(.32,now+.012); gain.gain.exponentialRampToValueAtTime(.0001,now+1.35);
    og.gain.setValueAtTime(.0001,now); og.gain.exponentialRampToValueAtTime(.055,now+.01); og.gain.exponentialRampToValueAtTime(.0001,now+.48);
    osc.connect(gain); gain.connect(ctx.destination); overtone.connect(og); og.connect(ctx.destination);
    osc.start(now); overtone.start(now); osc.stop(now+1.4); overtone.stop(now+.5);
    setPlayed(v=>v+1);
   }catch(e){setToast('Audio unavailable');}
 }
 const midiName=m=>{const n=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];return n[m%12]+(Math.floor(m/12)-1)};
 const freqFor=m=>440*Math.pow(2,(m-69)/12);
 function playKey(k){playMidi(k.midi)}
 function startMetronome(){if(metronome){clearInterval(timerRef.current);setMetronome(false);return;} const tick=()=>{try{const c=audio(),o=c.createOscillator(),g=c.createGain();o.frequency.value=1050;g.gain.value=.08;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.045)}catch{}};tick();timerRef.current=setInterval(tick,60000/bpm);setMetronome(true)}
 useEffect(()=>{if(metronome){clearInterval(timerRef.current);timerRef.current=setInterval(()=>{try{const c=audio(),o=c.createOscillator(),g=c.createGain();o.frequency.value=1050;g.gain.value=.08;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.045)}catch{}},60000/bpm)}},[bpm]);
 async function startMic(){
   setMicError('');
   if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
     setMicError(t.noMic);
     setTunerOn(false);
     return;
   }
   try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
    const ctx=audio();
    const source=ctx.createMediaStreamSource(stream);
    const analyser=ctx.createAnalyser();
    analyser.fftSize=4096;
    source.connect(analyser);
    micRef.current={stream,ctx,analyser,source};
    setTunerOn(true);
    const buf=new Float32Array(analyser.fftSize);
    const detect=()=>{
      if(!micRef.current)return;
      analyser.getFloatTimeDomainData(buf);
      let rms=0;
      for(let i=0;i<buf.length;i++)rms+=buf[i]*buf[i];
      rms=Math.sqrt(rms/buf.length);
      if(rms>.012){
       let best=0,bestCorr=0;
       for(let lag=55;lag<Math.min(1100,buf.length/2);lag++){
        let corr=0;
        for(let i=0;i<buf.length/2;i++)corr+=buf[i]*buf[i+lag];
        if(corr>bestCorr){bestCorr=corr;best=lag;}
       }
       if(best){
        const hz=ctx.sampleRate/best;
        if(hz>150&&hz<2200){
         const midi=Math.round(69+12*Math.log2(hz/440));
         const cents=Math.round(1200*Math.log2(hz/freqFor(midi)));
         setDetected({hz,midi,cents,name:midiName(midi)});
        }
       }
      }
      rafRef.current=requestAnimationFrame(detect);
    };
    detect();
   }catch(e){
    const message=e?.name==='NotAllowedError'||e?.name==='PermissionDeniedError'
      ? (lang==='ru'?'Доступ к микрофону запрещён. Разреши микрофон в настройках сайта или приложения.':'Microphone access was denied. Allow microphone access in site or app settings.')
      : e?.name==='NotFoundError'
        ? (lang==='ru'?'Микрофон не найден.':'No microphone was found.')
        : e?.name==='NotReadableError'
          ? (lang==='ru'?'Микрофон занят другим приложением.':'The microphone is being used by another app.')
          : t.noMic;
    setMicError(message);
    setTunerOn(false);
   }
 }
 function stopMic(){if(rafRef.current)cancelAnimationFrame(rafRef.current);if(micRef.current){micRef.current.stream.getTracks().forEach(x=>x.stop());micRef.current=null;}setTunerOn(false)}
 function finishLesson(){setCompleted(v=>v.includes(lessonIndex)?v:[...v,lessonIndex]);setToast(t.done);setTab('learn')}
 const currentLesson=LESSONS[lessonIndex];
 const targetNote=currentLesson?.task[lessonStep]||60;
 const nav=[['home',Home,t.home],['learn',GraduationCap,t.learn],['songs',Music2,t.songs],['practice',Target,t.practice],['settings',Settings,t.settings]];
 return <div className="app-shell">
  <header className="topbar"><div className="brand"><div className="brand-icon">♫</div><div><b>KaliMate</b><small>PLAY • LEARN • GROW</small></div></div><button className="lang-btn" onClick={()=>setLang(lang==='ru'?'en':'ru')}><Languages size={17}/>{lang==='ru'?'RU':'EN'}</button></header>
  <main>
   {tab==='home'&&<section className="screen">
    <div className="hero"><div className="hero-spark"><Sparkles size={18}/></div><div className="eyebrow">YOUR MUSICAL JOURNEY</div><h1>{t.hello}</h1><p>{t.subtitle}</p><div className="hero-stats"><div><strong>{played}</strong><span>{t.notes}</span></div><div><strong>{completed.length}/{LESSONS.length}</strong><span>{t.level}</span></div><div><strong>17</strong><span>KEYS</span></div></div><div className="hero-orb orb-one"></div><div className="hero-orb orb-two"></div></div>
    <div className="section-head"><div><span className="eyebrow">LET'S PLAY</span><h2>{t.instrument}</h2></div><span className="pill">C MAJOR · 17</span></div>
    <p className="muted small">{t.tap}</p><Kalimba keys={KEYS} onPlay={playKey}/>
    <div className="action-grid"><button className="action-card purple" onClick={()=>setTab('learn')}><GraduationCap/><b>{t.start}</b><span>{completed.length} / {LESSONS.length} lessons</span><ChevronRight/></button><button className="action-card mint" onClick={()=>setTab('practice')}><Target/><b>{t.practice}</b><span>{t.practiceTitle}</span><ChevronRight/></button></div>
    <div className="section-head"><h2>{t.tuner}</h2><button className="text-btn" onClick={()=>setTab('settings')}>{t.next} <ChevronRight size={15}/></button></div>
    <div className="mini-tuner" onClick={()=>setTab('settings')}><div className="tuner-icon"><Mic/></div><div><b>{t.tuner}</b><p>{t.tunerDesc}</p></div><ChevronRight/>
    </div>
   </section>}
   {tab==='learn'&&<section className="screen"><div className="page-title"><span className="eyebrow">LEVEL UP</span><h1>{t.learn}</h1><p>{t.lessons}</p></div><div className="progress-card"><div className="progress-top"><b>{t.progress}</b><strong>{completed.length}/{LESSONS.length}</strong></div><div className="progress-track"><i style={{width:`${completed.length/LESSONS.length*100}%`}}/></div></div>
    {LESSONS.map((l,i)=><button className="lesson-card" key={i} onClick={()=>{setLessonIndex(i);setLessonStep(0);setTab('lesson')}}><div className="lesson-number">{completed.includes(i)?<CheckCircle2/>:String(i+1).padStart(2,'0')}</div><div className="lesson-copy"><b>{name(l.title)}</b><p>{name(l.desc)}</p><span>{completed.includes(i)?t.lessonDone:`${l.task.length} ${t.notes.toLowerCase()}`}</span></div><ChevronRight/></button>)}
   </section>}
   {tab==='lesson'&&<section className="screen"><button className="back-link" onClick={()=>setTab('learn')}><ChevronLeft size={17}/>{t.back}</button><div className="page-title"><span className="eyebrow">LESSON {lessonIndex+1}</span><h1>{name(currentLesson.title)}</h1></div><div className="lesson-body"><div className="lesson-art"><BookOpen size={42}/><span>✦</span></div><p>{name(currentLesson.body)}</p></div><h3>{t.tryIt}</h3><div className="target-note"><span>{t.check}</span><strong>{midiName(targetNote)}</strong><small>{currentLesson.task[lessonStep]===undefined?'':`${lessonStep+1} / ${currentLesson.task.length}`}</small></div><Kalimba keys={KEYS} highlight={targetNote} onPlay={k=>{playKey(k);if(k.midi===targetNote){setToast(t.correct);setLessonStep(s=>s+1)}}}/><p className="muted small center">{lessonStep>=currentLesson.task.length?t.done:t.tap}</p>{lessonStep>=currentLesson.task.length?<button className="primary-btn" onClick={finishLesson}><Trophy size={18}/>{t.done}</button>:<button className="secondary-btn" onClick={()=>setLessonStep(0)}><RotateCcw size={16}/>{t.reset}</button>}</section>}
   {tab==='songs'&&<section className="screen"><div className="page-title"><span className="eyebrow">PLAY YOUR FIRST SONG</span><h1>{t.songsTitle}</h1><p>{t.songTip}</p></div>{SONGS.map(song=><button className={`song-card ${selectedSong.id===song.id?'selected':''}`} key={song.id} onClick={()=>{setSelectedSong(song);setSongIndex(0)}}><div className="song-cover"><Music2 size={26}/><span>♪</span></div><div className="song-copy"><b>{name(song.title)}</b><p>{song.notes.length} notes · {song.bpm} BPM</p><span className="difficulty">✦ BEGINNER</span></div><ChevronRight/></button>)}<div className="song-player"><div className="player-head"><div><span className="eyebrow">NOW LEARNING</span><h2>{name(selectedSong.title)}</h2></div><button className="round-btn" onClick={()=>{setSongIndex(0);selectedSong.notes.forEach((n,i)=>setTimeout(()=>playMidi(n),i*600))}}><Play fill="currentColor" size={18}/></button></div><div className="song-progress"><span>{songIndex+1} / {selectedSong.notes.length}</span><div className="progress-track"><i style={{width:`${(songIndex+1)/selectedSong.notes.length*100}%`}}/></div></div><div className="song-notes">{selectedSong.notes.map((n,i)=><button key={i} className={i===songIndex?'active':''} onClick={()=>{setSongIndex(i);playMidi(n)}}>{selectedSong.degrees[i]}</button>)}</div><div className="player-controls"><button className="secondary-btn" onClick={()=>setSongIndex(Math.max(0,songIndex-1))}><ChevronLeft/> {t.back}</button><button className="primary-btn compact" onClick={()=>{playMidi(selectedSong.notes[songIndex]);setSongIndex((songIndex+1)%selectedSong.notes.length)}}>{t.next}<ChevronRight/></button></div></div></section>}
   {tab==='practice'&&<section className="screen"><div className="page-title"><span className="eyebrow">DAILY SESSION</span><h1>{t.practiceTitle}</h1><p>{t.subtitle}</p></div><div className="practice-card"><div className="practice-icon"><Timer size={30}/></div><span className="eyebrow">METRONOME</span><h2>{bpm} <small>BPM</small></h2><input aria-label="BPM" type="range" min="40" max="180" value={bpm} onChange={e=>setBpm(Number(e.target.value))}/><div className="range-labels"><span>40</span><b>{t.bpm}</b><span>180</span></div><button className={metronome?'stop-btn':'primary-btn'} onClick={startMetronome}>{metronome?<><Pause size={18}/>{t.stop}</>:<><Play size={18}/>{t.startTimer}</>}</button></div><div className="tip-card"><Sparkles/><div><b>{lang==='ru'?'Совет дня':'Tip of the day'}</b><p>{lang==='ru'?'Начни медленно. Лучше сыграть пять нот чисто, чем двадцать — торопясь.':'Start slowly. Five clean notes are better than twenty rushed ones.'}</p></div></div><h2>{t.instrument}</h2><Kalimba keys={KEYS} onPlay={playKey}/></section>}
   {tab==='settings'&&<section className="screen"><div className="page-title"><span className="eyebrow">MAKE IT YOURS</span><h1>{t.settings}</h1></div><div className="settings-card"><div className="setting-row"><div className="setting-icon"><Languages/></div><div><b>{t.language}</b><p>{t.ru} / {t.en}</p></div><select value={lang} onChange={e=>setLang(e.target.value)}><option value="ru">RU</option><option value="en">EN</option></select></div><div className="setting-row"><div className="setting-icon"><Mic/></div><div><b>{t.tuner}</b><p>{t.tunerDesc}</p></div><button className={tunerOn?'toggle on':'toggle'} onClick={tunerOn?stopMic:startMic}>{tunerOn?'ON':'OFF'}</button></div></div><div className="tuner-card"><div className="tuner-title"><div><span className="eyebrow">LIVE TUNER</span><h2>{t.tuner}</h2></div><div className="mic-badge"><Mic size={18}/></div></div><div className="tuner-display"><strong>{detected?detected.name:'—'}</strong><span>{detected?`${Math.round(detected.hz)} Hz`:t.waiting}</span><div className="tune-meter"><div className="meter-center"></div><i style={{left:`${Math.max(3,Math.min(97,50+(detected?.cents||0)*.8))}%`}}/></div><div className="meter-labels"><span>♭</span><span>IN TUNE</span><span>♯</span></div><p>{detected?(Math.abs(detected.cents)<=8?t.inTune:detected.cents<0?t.tooLow:t.tooHigh):t.listening}</p>{detected&&<small>{detected.cents>0?'+':''}{detected.cents} cents · {midiName(detected.midi)}</small>}</div><button className={tunerOn?'stop-btn':'primary-btn'} onClick={tunerOn?stopMic:startMic}>{tunerOn?<><MicOff/>{t.micStop}</>:<><Mic/>{t.micStart}</>}</button>{micError&&<p className="error">{micError}</p>}</div><div className="about-card"><div className="brand-icon">♫</div><div><b>{t.about} · v1.0.0</b><p>{t.offline}</p><small>{t.save}</small></div></div></section>}
  </main>
  <nav className="bottom-nav">{nav.map(([id,Icon,label])=><button key={id} className={tab===id|| (tab==='lesson'&&id==='learn')?'active':''} onClick={()=>setTab(id)}><Icon size={20}/><span>{label}</span></button>)}</nav>
  {toast&&<div className="toast" onClick={()=>setToast('')}><CheckCircle2 size={17}/>{toast}<X size={15}/></div>}
 </div>
}
function Kalimba({keys,onPlay,highlight}){
 return <div className="kalimba-wrap"><div className="kalimba"><div className="tine-row">{keys.map((k,i)=><button key={i} className={`tine ${i===8?'center-tine':''} ${highlight===k.midi?'highlight':''}`} style={{'--i':i}} onClick={()=>onPlay(k)} aria-label={`${k.note}${k.octave}`}><span className="tine-note">{k.note}</span><small>{k.degree}</small></button>)}</div><div className="bridge"></div><div className="sound-hole"></div><div className="wood-detail">KALIMATE ✦</div></div><div className="kalimba-caption"><span>← LOW</span><span>HIGH →</span></div></div>
}
createRoot(document.getElementById('root')).render(<App/>);