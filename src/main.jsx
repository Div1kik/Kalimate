import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Home, GraduationCap, Music2, Target, Settings, Languages, Play, Pause, RotateCcw, Mic, MicOff, Volume2, CheckCircle2, Star, Trophy, ChevronRight, ChevronLeft, Sparkles, Heart, Timer, BookOpen, Headphones, X, Search, ExternalLink, Bookmark, BookmarkCheck, SkipBack, SkipForward } from 'lucide-react';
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
const NOTE_MIDI = {C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const NOTE_DEGREE = {C:'1',D:'2',E:'3',F:'4',G:'5',A:'6',B:'7'};
function makeSong(id,title,bpm,sequence){
 const notes=sequence.trim().split(/\s+/).map(v=>{const m=v.match(/^([A-G])([0-9])$/);return m?((Number(m[2])+1)*12+NOTE_MIDI[m[1]]):60;});
 const degrees=sequence.trim().split(/\s+/).map(v=>NOTE_DEGREE[v[0]]||'1');
 return {id,title,level:1,bpm,notes,degrees,playable:true,category:'Классика'};
}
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
  {id:'amazing-grace', title:{ru:'О дивная благодать',en:'Amazing Grace'}, level:1, bpm:76, notes:[67,72,76,72,76,74,72,69,67,67,72,76,72,76,79,76,72,69,67], degrees:['5','1','3','1','3','2','1','6','5','5','1','3','1','3','5','3','1','6','5']},
  makeSong('korobeiniki',{ru:'Коробейники (Тетрис)',en:'Korobeiniki (Tetris folk tune)'},112,'E4 G4 B4 G4 E4 A4 C5 E5 D5 C5 B4 C5 D5 E5 C5 A4 A4 F5 G5 A5 G5 F5 E5 F5 E5 D5 C5 B4 C5 D5 E5 C5 A4 A4 F5 G5 A5 G5 F5 E5 F5 E5 D5 C5 B4 C5 D5 E5 C5 A4 A4'),
  makeSong('drunken-sailor',{ru:'Пьяный моряк',en:'Drunken Sailor'},108,'A4 A4 A4 A4 A4 A4 A4 D4 F4 A4 G4 G4 G4 G4 G4 G4 G4 C4 E4 G4 A4 A4 A4 A4 A4 A4 A4 B4 C5 D5 C5 A4 G4 E4 D4 D4 A4 A4 A4 A4 D4 F4 A4 G4 G4 G4 G4 C4 E4 G4 A4 A4 A4 A4 B4 C5 D5 C5 A4 G4 E4 D4 D4'),
  makeSong('greensleeves',{ru:'Зелёные рукава',en:'Greensleeves'},88,'A4 C5 D5 E5 F5 E5 D5 B4 G4 A4 B4 C5 A4 A4 G4 A4 B4 E4 A4 C5 D5 E5 F5 E5 D5 B4 G4 A4 B4 C5 B4 A4 G4 F4 G4 A4 A4 G5 G5 F5 E5 D5 B4 G4 A4 B4 C5 A4 A4 G4 A4 B4 G4 E4 G5 G5 F5 E5 D5 B4 G4 A4 B4 C5 B4 A4 G4 F4 G4 A4 A4'),
  makeSong('fur-elise',{ru:'К Элизе',en:'Für Elise'},92,'E5 D5 E5 D5 E5 B4 D5 C5 A4 C4 E4 A4 B4 E4 G4 B4 C5 E4 E5 D5 E5 D5 E5 B4 D5 C5 A4 C4 E4 A4 B4 E4 C5 B4 A4'),
  makeSong('gymnopedie',{ru:'Гимнопедия № 1',en:'Gymnopédie No. 1'},66,'E5 G5 F5 E5 B4 A4 B4 C5 G4 E4 E5 G5 F5 E5 B4 A4 B4 C5 G4 B4 E5 D4'),
  makeSong('blue-danube',{ru:'На прекрасном голубом Дунае',en:'The Blue Danube'},144,'C4 E4 G4 G4 G5 G5 E5 E5 C4 C4 E4 G4 G4 G5 G5 F5 F5 D4 D4 F4 A4 A4 A5 A5 F5 F5 D4 D4 F4 A4 A4 A5 A5 E5 E5 C4 C4 E4 G4 C5 C6 C6 G5 G5 C4 C4 E4 G4 C5 C6 C6 A5 A5 D4 D4 F4 A4 A4 F4 G4 E5 C5 E4 E4 D4 A4 G4 C4'),
  makeSong('brahms-lullaby',{ru:'Колыбельная Брамса',en:'Brahms’ Lullaby'},84,'E4 E4 G4 E4 E4 G4 E4 G4 C5 B4 A4 A4 G4 D4 E4 F4 D4 D4 E4 F4 D4 F4 B4 A4 G4 B4 C5 C4 C4 C5 A4 F4 G4 E4 C4 F4 G4 A4 G4 C4 C4 C5 A4 F4 G4 E4 C4 F4 E4 D4 C4'),
  makeSong('yankee-doodle',{ru:'Янки Дудл',en:'Yankee Doodle'},108,'C5 C5 D5 E5 C5 E5 D5 G4 C5 C5 D5 E5 C5 B4 C5 C5 D5 E5 F5 E5 D5 C5 B4 G4 A4 B4 C5 C5 A4 B4 A4 G4 A4 B4 C5 G4 A4 G4 F4 E4 G4 A4 B4 A4 G4 A4 B4 C5 A4 G4 C5 B4 D5 C5 C5')
];

const EXTRA_LIBRARY = `
Auld Lang Syne|Народные|Folk & traditional
Away in a Manger|Рождество|Christmas
Carol of the Bells (Shchedryk)|Рождество|Christmas
Deck the Halls|Рождество|Christmas
Ding Dong Merrily on High|Рождество|Christmas
The First Noel|Рождество|Christmas
Go Tell It on the Mountain|Рождество|Christmas
God Rest Ye Merry, Gentlemen|Рождество|Christmas
Good Christian Men, Rejoice|Рождество|Christmas
Good King Wenceslas|Рождество|Christmas
Hark! The Herald Angels Sing|Рождество|Christmas
The Holly and the Ivy|Рождество|Christmas
I Saw Three Ships|Рождество|Christmas
In the Bleak Midwinter|Рождество|Christmas
It Came Upon the Midnight Clear|Рождество|Christmas
Jolly Old Saint Nicholas|Рождество|Christmas
Joy to the World|Рождество|Christmas
O Christmas Tree|Рождество|Christmas
O Come, All Ye Faithful|Рождество|Christmas
O Come, O Come Emmanuel|Рождество|Christmas
O Holy Night|Рождество|Christmas
O Little Town of Bethlehem|Рождество|Christmas
Silent Night|Рождество|Christmas
The Twelve Days of Christmas|Рождество|Christmas
We Three Kings|Рождество|Christmas
America the Beautiful|Народные|Folk & traditional
Battle Hymn of the Republic|Народные|Folk & traditional
Daisy Bell (Bicycle Built for Two)|Народные|Folk & traditional
Danny Boy (Londonderry Air)|Народные|Folk & traditional
La Cucaracha|Народные|Folk & traditional
Loch Lomond|Народные|Folk & traditional
My Bonnie Lies over the Ocean|Народные|Folk & traditional
Oh My Darling, Clementine|Народные|Folk & traditional
Oh! Susanna|Народные|Folk & traditional
Red River Valley|Народные|Folk & traditional
Sakura Sakura|Народные|Folk & traditional
Shenandoah|Народные|Folk & traditional
The Star-Spangled Banner|Народные|Folk & traditional
Waltzing Matilda|Народные|Folk & traditional
Be Thou My Vision|Духовные|Hymns
Come Thou Fount of Every Blessing|Духовные|Hymns
Holy, Holy, Holy|Духовные|Hymns
It Is Well with My Soul|Духовные|Hymns
Jesus Loves Me|Духовные|Hymns
Nearer, My God, to Thee|Духовные|Hymns
Swing Low, Sweet Chariot|Духовные|Hymns
What a Friend We Have in Jesus|Духовные|Hymns
Ave Maria (Schubert)|Классика|Classical
Beethoven’s Symphony No. 5|Классика|Classical
Bridal Chorus (Wagner)|Классика|Classical
Clair de Lune (Debussy)|Классика|Classical
Eine kleine Nachtmusik (Mozart)|Классика|Classical
Minuet in G|Классика|Classical
Moonlight Sonata|Классика|Classical
Morning Mood (Grieg)|Классика|Classical
In the Hall of the Mountain King|Классика|Classical
Jesu, Joy of Man’s Desiring|Классика|Classical
Pachelbel’s Canon|Классика|Classical
Mozart’s Symphony No. 40|Классика|Classical
Harry Potter — Hedwig’s Theme|Кино и сериалы|Movies
The Lord of the Rings — Concerning Hobbits|Кино и сериалы|Movies
The Lord of the Rings — May It Be|Кино и сериалы|Movies
The Lord of the Rings — In Dreams|Кино и сериалы|Movies
Pirates of the Caribbean — Davy Jones|Кино и сериалы|Movies
Star Wars — The Force Theme|Кино и сериалы|Movies
Narnia — Battle Theme|Кино и сериалы|Movies
Shrek — Eating Alone|Кино и сериалы|Movies
The Prince of Egypt — When You Believe|Кино и сериалы|Movies
Harry Potter — Harry’s Wondrous World|Кино и сериалы|Movies
Rocky — Gonna Fly Now|Кино и сериалы|Movies
Moana — You’re Welcome|Кино и сериалы|Movies
Pearl Harbor — Tennessee|Кино и сериалы|Movies
Elvis Presley — Can’t Help Falling in Love|Ретро и поп|Pop & classics
Céline Dion — My Heart Will Go On|Ретро и поп|Pop & classics
Leonard Cohen — Hallelujah|Ретро и поп|Pop & classics
Ben E. King — Stand by Me|Ретро и поп|Pop & classics
Christina Perri — A Thousand Years|Ретро и поп|Pop & classics
Scarborough Fair|Ретро и поп|Pop & classics
Yiruma — Kiss the Rain|Ретро и поп|Pop & classics
Studio Ghibli — Always With Me|Кино и сериалы|Movies
Studio Ghibli — One Summer’s Day|Кино и сериалы|Movies
Studio Ghibli — Carrying You|Кино и сериалы|Movies
Avatar — Leaves from the Vine|Кино и сериалы|Avatar
Frank Sinatra — Fly Me to the Moon|Ретро и поп|Sinatra
Interstellar — Main Theme|В планах|Search
`;
const EXTRA_ENTRIES = EXTRA_LIBRARY.trim().split('\n').filter(Boolean).map((line,i)=>{
 const [title,category,sourceGroup]=line.split('|');
 const source = sourceGroup==='Movies' ? 'https://www.carvedculture.in/blogs/articles/movie-soundtrack-kalimba-tabs' : sourceGroup==='Avatar' ? 'https://www.kalimbatabs.net/kalimba-tabs-tutorials/leaves-from-the-vine-avatar-the-last-airbender/' : sourceGroup==='Sinatra' ? 'https://www.kalimbatabs.net/kalimba-tabs-tutorials/frank-sinatra-fly-me-to-the-moon/' : sourceGroup==='Pop & classics' ? 'https://www.hluru.net/en-eu/pages/sheet-music-library' : sourceGroup==='Search' ? 'https://www.google.com/search?q=Interstellar+theme+kalimba+tabs' : 'https://newellabs.com/play/kalimba/tabs/';
 return {id:'library-'+i,title:{ru:title,en:title},category,playable:false,source,status:sourceGroup==='Search'?'wishlist':'external'};
});
const LIBRARY = [
 ...SONGS.map(song=>({...song,category:song.category||'Уже в приложении',playable:true})),
 ...EXTRA_ENTRIES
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
 const [songPlaying,setSongPlaying]=useState(false);
 const [songTempo,setSongTempo]=useState(88);
 const [autoScroll,setAutoScroll]=useState(true);
 const [songSearch,setSongSearch]=useState('');
 const [songCategory,setSongCategory]=useState('Все');
 const [favorites,setFavorites]=useState(()=>JSON.parse(localStorage.getItem('km-favorites')||'[]'));
 const [favoritesOnly,setFavoritesOnly]=useState(false);
 const [lessonIndex,setLessonIndex]=useState(0);
 const [lessonStep,setLessonStep]=useState(0);
 const [bpm,setBpm]=useState(80);
 const [metronome,setMetronome]=useState(false);
 const [tunerOn,setTunerOn]=useState(false);
 const [detected,setDetected]=useState(null);
 const [micError,setMicError]=useState('');
 const [lessonMic,setLessonMic]=useState(false);
 const [lessonFeedback,setLessonFeedback]=useState('');
 const [lessonMistakes,setLessonMistakes]=useState(0);
 const lessonMicRef=useRef({active:false,armed:true,lastAt:0,target:60});
 const [toast,setToast]=useState('');
 const audioRef=useRef(null), timerRef=useRef(null), micRef=useRef(null), rafRef=useRef(null), playbackTimerRef=useRef(null), noteRefs=useRef([]), noteStripRef=useRef(null);
 const t=TXT[lang], name=n=>typeof n==='string'?n:n[lang];
 const todayCount=played;
 useEffect(()=>{localStorage.setItem('km-lang',lang)},[lang]);
 useEffect(()=>{localStorage.setItem('km-played',String(played))},[played]);
 useEffect(()=>{localStorage.setItem('km-done',JSON.stringify(completed))},[completed]);
 useEffect(()=>{localStorage.setItem('km-favorites',JSON.stringify(favorites))},[favorites]);
 useEffect(()=>{if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});},[]);
 useEffect(()=>()=>{clearInterval(timerRef.current);clearInterval(playbackTimerRef.current);stopMic();},[]);
 useEffect(()=>{if(autoScroll&&noteRefs.current[songIndex])noteRefs.current[songIndex].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});},[songIndex,autoScroll]);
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
         const lm=lessonMicRef.current;
         if(lm.active&&lm.armed&&performance.now()-lm.lastAt>220){
           lm.armed=false;lm.lastAt=performance.now();
           if(midi===lm.target){setLessonFeedback('correct');setLessonStep(v=>v+1);setToast('Верно! Отлично сыграно.');}
           else {setLessonMistakes(v=>v+1);setLessonFeedback('wrong:'+midiName(midi));}
         }
        }
       }
      } else if(rms<.006){lessonMicRef.current.armed=true;}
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
    setLessonMic(false);lessonMicRef.current.active=false;
    setTunerOn(false);
   }
 }
 async function startLessonListening(){setLessonFeedback('');setLessonMistakes(0);lessonMicRef.current.armed=true;lessonMicRef.current.lastAt=0;setLessonMic(true);await startMic();}
 function stopLessonListening(){setLessonMic(false);lessonMicRef.current.active=false;stopMic();}
 function stopMic(){setLessonMic(false);lessonMicRef.current.active=false;if(rafRef.current)cancelAnimationFrame(rafRef.current);if(micRef.current){micRef.current.stream.getTracks().forEach(x=>x.stop());micRef.current=null;}setTunerOn(false)}
 function stopSongPlayback(reset=false){clearInterval(playbackTimerRef.current);playbackTimerRef.current=null;setSongPlaying(false);if(reset)setSongIndex(0)}
 function startSongPlayback(from=songIndex){
   if(!selectedSong?.playable)return;
   clearInterval(playbackTimerRef.current);
   const notes=selectedSong.notes;
   if(!notes.length)return;
   let index=Math.max(0,Math.min(from,notes.length-1));
   setSongIndex(index);playMidi(notes[index]);setSongPlaying(true);
   playbackTimerRef.current=setInterval(()=>{
     index+=1;
     if(index>=notes.length){clearInterval(playbackTimerRef.current);playbackTimerRef.current=null;setSongPlaying(false);setSongIndex(notes.length-1);return;}
     setSongIndex(index);playMidi(notes[index]);
   },60000/songTempo);
 }
 function toggleFavorite(id){setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])}
 const categories=['Все',...new Set(SONGS.map(x=>x.category||'Классика'))];
 const visibleLibrary=SONGS.filter(song=>{
   const title=typeof song.title==='string'?song.title:(song.title[lang]||song.title.en);
   return (songCategory==='Все'||song.category===songCategory)&&(!favoritesOnly||favorites.includes(song.id))&&(!songSearch||title.toLowerCase().includes(songSearch.toLowerCase()));
 });
 function finishLesson(){setCompleted(v=>v.includes(lessonIndex)?v:[...v,lessonIndex]);setToast(t.done);setTab('learn')}
 const currentLesson=LESSONS[lessonIndex];
 const targetNote=currentLesson?.task[lessonStep]||60;
 useEffect(()=>{lessonMicRef.current.active=lessonMic&&lessonStep<currentLesson.task.length;lessonMicRef.current.target=targetNote;},[lessonMic,lessonStep,lessonIndex,targetNote]);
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
   {tab==='lesson'&&<section className="screen"><button className="back-link" onClick={()=>setTab('learn')}><ChevronLeft size={17}/>{t.back}</button><div className="page-title"><span className="eyebrow">LESSON {lessonIndex+1}</span><h1>{name(currentLesson.title)}</h1></div><div className="lesson-body"><div className="lesson-art"><BookOpen size={42}/><span>✦</span></div><p>{name(currentLesson.body)}</p></div><h3>{lang==='ru'?'Твоя задача':'Your task'}</h3><div className="target-note"><span>{lang==='ru'?'Сыграй эту ноту на настоящей калимбе':'Play this note on your real kalimba'}</span><strong>{midiName(targetNote)}</strong><small>{lessonStep+1} / {currentLesson.task.length} · {lang==='ru'?'Ошибок':'Mistakes'}: {lessonMistakes}</small></div><div className="lesson-feedback">{lessonFeedback==='correct'?<><CheckCircle2 size={18}/> {lang==='ru'?'Правильно! Следующая нота.':'Correct! Next note.'}</>:lessonFeedback.startsWith('wrong:')?<><X size={18}/> {lang==='ru'?`Услышал ${lessonFeedback.slice(6)}, а нужна ${midiName(targetNote)}. Попробуй ещё раз.`:`Heard ${lessonFeedback.slice(6)}, expected ${midiName(targetNote)}. Try again.`}</>:lessonMic?(lang==='ru'?'Слушаю калимбу… сыграй подсвеченную ноту.':'Listening… play the highlighted note.'): (lang==='ru'?'Можно тренироваться на виртуальных язычках или включить микрофон для проверки настоящего инструмента.':'Practice with the virtual tines or enable the microphone to check your real instrument.')}</div><Kalimba keys={KEYS} highlight={targetNote} onPlay={k=>{if(lessonMic)return;playKey(k);if(k.midi===targetNote){setLessonFeedback('correct');setLessonStep(s=>s+1)}else{setLessonMistakes(v=>v+1);setLessonFeedback('wrong:'+midiName(k.midi));}}}/><button className={lessonMic?'stop-btn':'primary-btn'} onClick={lessonMic?stopLessonListening:startLessonListening}>{lessonMic?<><MicOff size={18}/>{lang==='ru'?'Остановить прослушивание':'Stop listening'}</>:<><Mic size={18}/>{lang==='ru'?'Играть на настоящей калимбе · включить микрофон':'Use real kalimba · enable microphone'}</>}</button>{micError&&<p className="error">{micError}</p>}<p className="muted small center">{lang==='ru'?'Микрофон должен быть разрешён. Лучше играть по одной ноте в тихом помещении.':'Allow microphone access. Play one note at a time in a quiet room.'}</p>{lessonStep>=currentLesson.task.length?<button className="primary-btn" onClick={()=>{stopLessonListening();finishLesson()}}><Trophy size={18}/>{t.done}</button>:<button className="secondary-btn" onClick={()=>{setLessonStep(0);setLessonMistakes(0);setLessonFeedback('');}}><RotateCcw size={16}/>{t.reset}</button>}</section>}
   {tab==='songs'&&<section className="screen">
    <div className="page-title"><span className="eyebrow">KALIMATE MUSIC LIBRARY</span><h1>{t.songsTitle}</h1><p>{lang==='ru'?'Выбирай мелодию и учись играть по нотам прямо здесь.':'Choose a song and learn it note by note right here.'}</p></div>
    <div className="library-highlight"><div className="library-highlight-icon"><Music2 size={22}/></div><div><b>{SONGS.length} {lang==='ru'?'мелодий с нотами внутри приложения':'songs with in-app notes'}</b><span>{lang==='ru'?'Все мелодии открываются и проигрываются внутри KaliMate':'Every song opens and plays inside KaliMate'}</span></div><Sparkles size={18}/></div>
    <div className="library-search"><Search size={18}/><input value={songSearch} onChange={e=>setSongSearch(e.target.value)} placeholder={lang==='ru'?'Найти песню или исполнителя…':'Search song or artist…'}/><button onClick={()=>setSongSearch('')} aria-label="Clear search"><X size={16}/></button></div>
    <div className="library-toolbar"><span>{visibleLibrary.length} {lang==='ru'?'найдено':'found'}</span><button className={favoritesOnly?'filter-chip active':'filter-chip'} onClick={()=>setFavoritesOnly(v=>!v)}><Heart size={14} fill={favoritesOnly?'currentColor':'none'}/>{lang==='ru'?'Избранное':'Favorites'}</button></div>
    <div className="category-scroll">{categories.map(cat=><button key={cat} className={songCategory===cat?'category-chip active':'category-chip'} onClick={()=>setSongCategory(cat)}>{cat}</button>)}</div>
    <div className="library-list">{visibleLibrary.map(song=>{
      const title=typeof song.title==='string'?song.title:song.title[lang];
      const isFav=favorites.includes(song.id);
      return <div className={`song-card library-song ${selectedSong.id===song.id?'selected':''}`} key={song.id}>
       <button className="song-main" onClick={()=>{
         if(song.playable){stopSongPlayback();setSelectedSong(song);setSongTempo(song.bpm||88);setSongIndex(0);}
         else if(song.source)window.open(song.source,'_blank','noopener,noreferrer');
       }}>
        <div className="song-cover"><Music2 size={23}/><span>♪</span></div><div className="song-copy"><b>{title}</b><p>{song.playable?`${song.notes.length} ${lang==='ru'?'нот':'notes'} · ${song.bpm||88} BPM`:song.category}</p><span className={song.playable?'difficulty':'source-label'}>{song.playable?(lang==='ru'?'▶ ИГРАЕТСЯ В ПРИЛОЖЕНИИ':'▶ PLAY IN APP'):song.status==='wishlist'?(lang==='ru'?'✦ ИЩЕМ ПРОВЕРЕННЫЕ ТАБЫ':'✦ TAB SEARCH PENDING'):(lang==='ru'?'↗ ОТКРЫТЬ ТАБЫ':'↗ OPEN TABS')}</span></div>
       </button>
       <button className="favorite-btn" onClick={()=>toggleFavorite(song.id)} aria-label={isFav?'Remove from favorites':'Add to favorites'}>{isFav?<BookmarkCheck size={18}/>:<Bookmark size={18}/>}</button>
      </div>;
    })}{visibleLibrary.length===0&&<div className="empty-library">{lang==='ru'?'Ничего не найдено. Попробуй другое название.':'No songs found. Try another title.'}</div>}</div>
    {selectedSong?.playable&&<div className="song-player" id="song-player">
     <div className="player-head"><div><span className="eyebrow">NOW PLAYING</span><h2>{name(selectedSong.title)}</h2><p className="player-subtitle">{selectedSong.notes.length} {lang==='ru'?'нот в табулатуре':'notes in this tab'}</p></div><div className="player-play-actions"><button className="round-btn" onClick={()=>songPlaying?stopSongPlayback():startSongPlayback(songIndex)}>{songPlaying?<Pause fill="currentColor" size={18}/>:<Play fill="currentColor" size={18}/>}</button></div></div>
     <div className="song-progress"><span>{Math.min(songIndex+1,selectedSong.notes.length)} / {selectedSong.notes.length}</span><div className="progress-track"><i style={{width:`${(songIndex+1)/selectedSong.notes.length*100}%`}}/></div></div>
     <div className="song-notes" ref={noteStripRef}>{selectedSong.notes.map((n,i)=><button ref={el=>noteRefs.current[i]=el} key={i} className={i===songIndex?'active':''} onClick={()=>{stopSongPlayback();setSongIndex(i);playMidi(n)}}>{selectedSong.degrees[i]}</button>)}</div>
     <div className="player-options"><label><span>{lang==='ru'?'Темп':'Tempo'} · {songTempo} BPM</span><input type="range" min="45" max="160" value={songTempo} onChange={e=>{const v=Number(e.target.value);setSongTempo(v);if(songPlaying)startSongPlayback(songIndex)}}/></label><button className={autoScroll?'toggle on':'toggle'} onClick={()=>setAutoScroll(v=>!v)}>{lang==='ru'?'Автопрокрутка':'Auto-scroll'}: {autoScroll?'ON':'OFF'}</button></div>
     <div className="player-controls"><button className="secondary-btn" onClick={()=>{stopSongPlayback();setSongIndex(0)}}><SkipBack size={17}/>{lang==='ru'?'Сначала':'Restart'}</button><button className="secondary-btn" onClick={()=>{if(songPlaying)stopSongPlayback();else startSongPlayback(songIndex)}}>{songPlaying?<><Pause size={17}/>{lang==='ru'?'Пауза':'Pause'}</>:<><Play size={17}/>{lang==='ru'?'Продолжить':'Resume'}</>}</button><button className="primary-btn compact" onClick={()=>{stopSongPlayback();setSongIndex(i=>Math.min(selectedSong.notes.length-1,i+1));playMidi(selectedSong.notes[Math.min(selectedSong.notes.length-1,songIndex+1)])}}><SkipForward size={17}/></button></div>
    </div>}
    <div className="library-note">{lang==='ru'?'В библиотеке отображаются только мелодии с нотами внутри приложения. Новые композиции добавляются после проверки диапазона калимбы.':'Only songs with in-app notes appear here. New pieces are added after checking the kalimba range.'}</div>
   </section>}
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
