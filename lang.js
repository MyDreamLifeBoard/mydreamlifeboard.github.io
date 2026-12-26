/* Arabic / English. This file only changes what is shown on the page.
   Saved data (goals, habits, photos, Google Drive copy) is the same in both languages.
   The choice is kept on this device only. A link ending in ?lang=ar or ?lang=en also sets it. */
(()=>{
const KEY='irada-lang';let L='en';
try{const u=new URLSearchParams(location.search).get('lang');if(u==='ar'||u==='en')localStorage.setItem(KEY,u);L=localStorage.getItem(KEY)==='ar'?'ar':'en'}catch(e){}
const ar=L==='ar',H=document.documentElement;
const V=window.VBL={ar,own:false};
const setLang=l=>{try{localStorage.setItem(KEY,l)}catch(e){}
 const u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.delete('lang');location.replace(u)}else location.reload()};

/* The language button, always written in the other language */
const css=document.createElement('style');css.textContent=`
#langBtn{position:absolute;top:10px;left:12px;z-index:50;height:44px;padding:0 16px;border-radius:999px;border:2px solid var(--line);background:var(--card);color:var(--p);font:700 16px "Tajawal",Nunito,sans-serif!important;box-shadow:0 3px 8px rgba(0,0,0,.12);cursor:pointer}
@media(min-width:900px){#langBtn{left:auto;right:66px}}`;
document.head.append(css);
document.addEventListener('DOMContentLoaded',()=>{const b=document.createElement('button');b.id='langBtn';b.type='button';b.lang=ar?'en':'ar';b.textContent=ar?'English':'العربية';
 b.setAttribute('aria-label',ar?'Switch to English':'التبديل إلى العربية');b.addEventListener('click',()=>setLang(ar?'en':'ar'));document.body.append(b)});
if(!ar)return;

H.lang='ar';H.dir='rtl';
const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Playpen+Sans+Arabic:wght@400;700&family=Aref+Ruqaa:wght@700&family=Tajawal:wght@400;700&family=Amiri:wght@400;700&display=swap';document.head.append(f);

V.months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
V.areas=['الإيمان','المال','العلامة','الصحة','السفر','النمو'];
V.days=['ن','ث','ر','خ','ج','س','ح'];
V.dayNames=['الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'];

const D={
/* top of the page */
'✿ Style & font':'✿ الألوان والخط','Choose a style':'اختيار الألوان','Choose your style:':'الألوان:','Lavender dream':'حلم اللافندر','Cherry gingham':'كاروهات الكرز','Sage future me':'أخضر المريمية','Coastal calm':'هدوء الساحل','Warm terracotta':'تراكوتا دافئة',
'Choose a font':'اختيار الخط','Font:':'الخط:','Handwritten':'خط اليد','Script':'رقعة','Classic':'كلاسيكي','Modern':'حديث',
"Today's intention ♡":'نيّة اليوم ♡',"Today's intention":'نيّة اليوم','I choose to be steady, kind and brave today.':'أختار اليوم الثبات واللطف والشجاعة.',
'♡ Dream it. Plan it. Become it. ♡':'♡ حلم، ثم خطة، ثم واقع ♡','Reminder ♡':'تذكير ♡','Reminder':'تذكير',
'Big dreams start with small steps every day. Be patient with yourself.':'الأحلام الكبيرة تبدأ بخطوات صغيرة كل يوم. الصبر على النفس جزء من الطريق.',
'Pages':'الصفحات','Today':'اليوم','Goals':'الأهداف','Gratitude':'الامتنان','Habits':'العادات','Vision board':'لوحة الأحلام','Reflect':'التأمل','My answers':'إجاباتي',
/* settings */
'Settings':'الإعدادات','Settings: Google Drive and backup':'الإعدادات: Google Drive والنسخة الاحتياطية',
'☁ Connect Google Drive':'☁ الربط مع Google Drive','Disconnect':'إلغاء الربط','↻ Sync now':'↻ مزامنة الآن',
'Optional: see your board on all your devices. It is saved in your own Google Drive, never on this website.':'اختياري: لتظهر اللوحة على كل الأجهزة. تُحفظ في حساب Google Drive الخاص بصاحب اللوحة، ولا تُحفظ في هذا الموقع أبدًا.',
'Save a backup file ⤓':'حفظ نسخة احتياطية ⤓','Load a backup file':'فتح نسخة احتياطية','A backup file holds your whole page, photos included. Keep it private.':'النسخة الاحتياطية تحتوي على الصفحة كاملة مع الصور. الأفضل حفظها في مكان خاص.',
'Preparing your file…':'جارٍ تجهيز الملف…','Saved ♡ Keep this file private: it holds your whole page.':'تم الحفظ ♡ هذا الملف خاص لأنه يحتوي على الصفحة كاملة.','Could not make the file here. Try on a computer.':'تعذّر إنشاء الملف هنا. يمكن المحاولة من جهاز كمبيوتر.',
'This will replace what is on this page now with the backup. Choose the same file again to confirm.':'ستحل النسخة الاحتياطية محل الصفحة الحالية. للتأكيد، يُرجى اختيار الملف نفسه مرة أخرى.','Loading your page…':'جارٍ فتح الصفحة…','That file is not a vision board backup.':'هذا الملف ليس نسخة احتياطية من لوحة الأحلام.',
'Syncing with your Google Drive…':'جارٍ المزامنة مع Google Drive…','Synced with your Google Drive ✓':'تمت المزامنة مع Google Drive ✓','Press "Sync now" to reconnect to Google Drive.':'لإعادة الاتصال مع Google Drive: زر «مزامنة الآن».','Could not reach Google Drive right now. Your entries are still saved on this device.':'تعذّر الوصول إلى Google Drive الآن. كل ما كُتب ما زال محفوظًا على هذا الجهاز.',
'Google sign-in is still loading. Try again in a moment.':'تسجيل الدخول إلى Google ما زال قيد التحميل. يمكن المحاولة بعد لحظات.','Not connected. Your entries are still saved on this device.':'لم يتم الربط. كل ما كُتب ما زال محفوظًا على هذا الجهاز.','Updated from your Google Drive ✓ Press "Sync now" to keep syncing.':'تم التحديث من Google Drive ✓ لمتابعة المزامنة: زر «مزامنة الآن».','Press "Sync now" to get your latest entries from Google Drive.':'للحصول على آخر التحديثات من Google Drive: زر «مزامنة الآن».',
'Disconnected. Your entries stay on this device, and your copy in Google Drive is untouched.':'تم إلغاء الربط. كل شيء باقٍ على هذا الجهاز، والنسخة في Google Drive لم تتغير.',
/* goals */
'My main goal this year ♡':'هدفي الأكبر هذه السنة ♡','My big goal':'هدفي الكبير','Run a 10k race':'المشاركة في سباق 10 كم',
"By October 2027 · Why: to feel strong and show my daughter what's possible.":'بحلول أكتوبر 2027 · لماذا؟ لأشعر بالقوة وأُري ابنتي أن كل شيء ممكن.',
'My goals by life area':'أهدافي في مجالات الحياة','Update progress':'تحديث التقدم','Fill in your questionnaire to add your goals.':'تظهر الأهداف هنا بعد تعبئة صفحة «إجاباتي».','If I fall behind:':'إذا تأخرت:','Tap to see your plan if you fall behind':'خطتي إذا تأخرت',
'Letting go of:':'أتخلى عن:','Cheering me on:':'من يشجعني:','I will celebrate by:':'سأحتفل بـ:',
'Run 5 km without stopping':'الجري 5 كم دون توقف','Join a running group':'الانضمام إلى مجموعة جري','Run 8 km':'الجري 8 كم','Race day: 10k':'يوم السباق: 10 كم',
'Feb':'فبراير','Apr':'أبريل','Jul':'يوليو','Oct':'أكتوبر',
'Read the whole Quran with tafsir':'قراءة القرآن كاملًا مع التفسير','Save 30,000 AED':'ادخار 30,000 درهم','Reach 10k followers':'الوصول إلى 10 آلاف متابع','Umrah with my mother':'عمرة مع أمي','Finish an AI certificate':'إتمام شهادة في الذكاء الاصطناعي',
'Savings jar':'حصّالة الادخار','saved ♡':'تم ادخاره ♡','Add savings (AED)':'إضافة مبلغ (درهم)','Add':'إضافة',
/* life balance */
'Life balance':'توازن الحياة','Previous month':'الشهر السابق','Next month':'الشهر التالي','How I feel in each area today, 1 to 10':'شعوري في كل مجال اليوم، من 1 إلى 10','Update my scores':'تحديث الدرجات','Done':'تم','Scores from the questionnaire':'الدرجات من صفحة إجاباتي','1 to 10':'من 1 إلى 10',
/* reminder */
"Today's reminder ♡":'تذكير اليوم ♡','Quran':'قرآن','Hadith':'حديث','Quote':'اقتباس','Arabic text of this verse':'نص الآية','Arabic text of this hadith':'نص الحديث',
/* gratitude */
'365 days of gratitude ♡':'365 يومًا من الامتنان ♡','Choose a year':'اختيار السنة','Gratitude mind map, one leaf per day':'شجرة الامتنان، ورقة لكل يوم','Gratitude leaf':'ورقة امتنان','Close':'إغلاق','Not now':'ليس الآن',"Today's gratitude":'امتنان اليوم',
"What is one thing you're grateful for today?":'ما الشيء الذي أشعر بالامتنان له اليوم؟',"Today I'm grateful for...":'أشعر بالامتنان اليوم لـ...',"Today I'm grateful for":'امتنان اليوم','Add to my tree ♡':'إضافة إلى شجرتي ♡','Update my leaf ♡':'تحديث ورقتي ♡',
'Previous year':'السنة السابقة','Next year':'السنة التالية','Tap any leaf to open that day.':'لمسة على أي ورقة تفتح ذلك اليوم.',"Each day adds a leaf to its month's branch. By the end of the year, the map is full.":'كل يوم يضيف ورقة إلى غصن شهره، وفي نهاية السنة تكتمل الشجرة.','Clear sample entries':'مسح الأمثلة',
"Today's leaf is on your tree ♡":'ورقة اليوم على الشجرة ♡',"Today's leaf is waiting ♡":'ورقة اليوم في الانتظار ♡',"Change today's gratitude":'تعديل امتنان اليوم',"Add today's gratitude":'إضافة امتنان اليوم',
/* habits */
"Habits I'm building":'عادات أبنيها','Edit habits':'تعديل العادات','Choose a week':'اختيار الأسبوع','This week':'هذا الأسبوع','· tap a circle to fill in a day you missed':'· لمسة على الدائرة تسجّل يومًا فات','this year':'هذه السنة','look back':'نظرة للخلف','Days in a row':'أيام متتالية',
"🔥 shows how many days in a row you've kept each habit. Scroll the weeks below to look back or fill in a day you missed.":'🔥 عدد الأيام المتتالية لكل عادة. الأسابيع بالأعلى قابلة للتمرير، لمراجعة ما مضى أو تسجيل يوم فات.',
'New habit':'عادة جديدة','Add a habit, e.g. Walk 8,000 steps':'عادة جديدة، مثل: المشي 8,000 خطوة','Habit name':'اسم العادة','No habits yet. Tap Edit habits to add one.':'لا توجد عادات بعد. تُضاف من زر «تعديل العادات».',
'Morning athkar':'أذكار الصباح','Run or walk':'جري أو مشي','Read Quran':'قراءة القرآن','Drink 2 L water':'شرب لترين من الماء','Post content':'نشر محتوى','Sleep by 11':'النوم قبل 11',
/* small wins */
'Small wins ♡':'إنجازات صغيرة ♡','Edit':'تعديل','New small win':'إنجاز جديد','Small win':'إنجاز','Add a win, big or small':'إنجاز كبير أو صغير','No wins yet. Add the first one below.':'لا توجد إنجازات بعد. أول إنجاز يُضاف بالأسفل.',
'Joined a running group':'انضممت إلى مجموعة جري','Saved 1,000 AED this month':'ادخرت 1,000 درهم هذا الشهر','Ran 5 km without stopping':'جريت 5 كم دون توقف','Finished module 1 of my AI course':'أنهيت الوحدة الأولى من دورة الذكاء الاصطناعي','Read Surah Al-Kahf on Friday':'قرأت سورة الكهف يوم الجمعة','Posted 3 reels this week':'نشرت 3 مقاطع هذا الأسبوع',
/* reflection */
'Monthly reflection':'تأمل الشهر','What went well this month?':'ما الذي سار جيدًا هذا الشهر؟','What can I improve?':'ما الذي يمكنني تحسينه؟','What am I proud of?':'ما الذي أفتخر به؟',
'I ran 5 km without stopping and kept my morning athkar most days.':'جريت 5 كم دون توقف، وحافظت على أذكار الصباح معظم الأيام.','Sleep earlier on weeknights and post content on a set day.':'النوم أبكر خلال الأسبوع، ونشر المحتوى في يوم محدد.','Saving 7,500 AED so far and staying kind to myself on slow days.':'ادخار 7,500 درهم حتى الآن، واللطف مع نفسي في الأيام البطيئة.',
/* vision board */
'Vision board canvas':'مساحة لوحة الأحلام','Your board is empty. Press ✎ Edit my board to add photos and words ♡':'اللوحة فارغة. تُضاف الصور والكلمات من زر ✎ تعديل لوحتي ♡','✎ Edit my board':'✎ تعديل لوحتي','✓ Done editing':'✓ انتهى التعديل','Save my board ⤓':'حفظ لوحتي ⤓','Save my board':'حفظ لوحتي','Save my board ♡':'حفظ لوحتي ♡',
'Bring to front':'إلى الأمام','Send to back':'إلى الخلف','Crop':'قص','Frame: none':'الإطار: بدون','Frame: tape':'الإطار: شريط لاصق','Frame: white polaroid':'الإطار: بولارويد أبيض','Edit these words':'تعديل الكلمات','Save words':'حفظ الكلمات','Font':'الخط','Default':'الأصلي','Elegant serif':'أنيق','Bold':'عريض','Retro':'قديم','Simple':'بسيط','Amiri (Arabic)':'أميري','Text':'النص','Background':'الخلفية','No background':'بدون خلفية','Reset':'إعادة ضبط','Remove':'حذف',
'Arrow keys move it, + and − resize, [ and ] turn.':'الأسهم للتحريك، + و − للحجم، [ و ] للتدوير.',
'My gallery':'معرض صوري','Tap a picture to change it, tap the caption to rename it, or add as many photos as you like.':'لمسة على الصورة لتغييرها، أو على العنوان لتعديله، ويمكن إضافة أي عدد من الصور.','+ Add photos':'+ إضافة صور','Add photos to the gallery':'إضافة صور إلى المعرض','Caption':'العنوان',
'Race day':'يوم السباق','Umrah':'عمرة','My studio':'الاستوديو','Morning reading':'قراءة الصباح','Graduation':'التخرج','Desert trip':'رحلة إلى الصحراء','Self-care Sunday':'يوم العناية بالنفس','Flowers from Mama':'ورد من ماما','Sunrise walk':'مشي وقت الشروق',
'Add to my board':'إضافة إلى لوحتي','Your own photos':'صوري','Upload photos':'رفع صور','Paste picture':'لصق صورة','Paste your picture here':'مكان لصق الصورة','Now press ⌘V (Ctrl+V on Windows)':'الآن ⌘V (أو Ctrl+V على ويندوز)',
'Find photos on':'صور جميلة على','. Right-click a picture, choose Copy Image, then press Paste picture.':'. زر الفأرة الأيمن على الصورة، ثم «نسخ الصورة»، ثم زر «لصق صورة» هنا.',
'Add words':'إضافة كلمات','Words to add':'الكلمات','e.g. Alhamdulillah Strong and calm (press Enter for a new line)':'مثل: الحمد لله، قوة وهدوء (زر Enter لسطر جديد)',
'Becoming 2027':'Becoming 2027','Read the Quran with tafsir':'قراءة القرآن مع التفسير','Umrah with Mama ♡':'عمرة مع ماما ♡','Run my first 10k':'أول سباق 10 كم','30,000 AED saved':'ادخار 30,000 درهم','10k followers':'10 آلاف متابع','AI certified':'شهادة الذكاء الاصطناعي','Alhamdulillah':'الحمد لله','Fitter in mind and body':'لياقة في العقل والجسم','My vision board':'لوحة أحلامي',
'Adding…':'جارٍ الإضافة…','Pasted onto your board ♡':'تمت الإضافة إلى اللوحة ♡','That picture type could not be read. Save it, then use Upload.':'تعذّرت قراءة هذا النوع من الصور. الحل: حفظ الصورة ثم زر «رفع صور».',
'Your clipboard has a link or text, not a picture. Right-click the picture itself and choose Copy Image.':'المنسوخ رابط أو نص وليس صورة. المطلوب: زر الفأرة الأيمن على الصورة نفسها ثم «نسخ الصورة».','That pasted text or a link, not a picture. Right-click the picture itself and choose Copy Image.':'المنسوخ رابط أو نص وليس صورة. المطلوب: زر الفأرة الأيمن على الصورة نفسها ثم «نسخ الصورة».',
'That copied a link, not the picture itself. On Pinterest, open the pin, right-click the big picture and choose Copy Image (not Copy Link). If that option is missing, choose Save Image As, then use Upload.':'المنسوخ رابط وليس الصورة نفسها. في Pinterest: فتح الصورة، ثم زر الفأرة الأيمن على الصورة الكبيرة و«نسخ الصورة». وإن لم يظهر الخيار: حفظ الصورة ثم زر «رفع صور».','Nothing to paste. Right-click the picture, choose Copy Image, then click the board and press ⌘V.':'لا توجد صورة منسوخة. المطلوب: زر الفأرة الأيمن على الصورة، ثم «نسخ الصورة»، ثم ⌘V على اللوحة.',
'Board':'اللوحة','Phone wallpaper':'خلفية للهاتف','Your vision board':'لوحة أحلامي','Download picture':'تنزيل الصورة','Download PDF to print':'تنزيل PDF للطباعة','Making your picture…':'جارٍ تجهيز الصورة…','On a phone you can also press and hold the picture and choose Save to Photos.':'على الهاتف: ضغطة مطوّلة على الصورة ثم «حفظ في الصور».','Sorry, the picture could not be made here. You can take a screenshot of your board instead.':'عذرًا، تعذّر تجهيز الصورة هنا. يمكن أخذ لقطة شاشة للّوحة.','Saved ♡':'تم الحفظ ♡','Not saved.':'لم يتم الحفظ.','One moment, then try again.':'لحظة، ثم محاولة أخرى.','Saving did not work here. Press and hold (or right-click) the picture to save it.':'لم ينجح الحفظ هنا. ضغطة مطوّلة على الصورة تتيح حفظها.','Making your PDF…':'جارٍ تجهيز ملف PDF…',
'Crop photo':'قص الصورة','Crop your photo':'قص الصورة','Drag the box to choose what to keep. Pull its corners to make it bigger or smaller.':'المربع يحدد الجزء الذي سيبقى، وزواياه تكبّره أو تصغّره.','Photo being cropped':'الصورة','Square':'مربع','Whole photo':'الصورة كاملة','Cancel':'إلغاء',
/* questionnaire */
'Let’s map out your':'لنرسم خطة','Fill this in before or during the workshop. When you press':'يمكن تعبئة هذه الصفحة قبل الورشة أو خلالها. بعد الضغط على','Fill my page':'تعبئة صفحتي',', your dashboard and goals update from your answers. Your answers stay on this device, and you can come back and change them any time.':'، تتحدث الصفحات والأهداف من الإجابات. الإجابات تبقى على هذا الجهاز، ويمكن تعديلها في أي وقت.',
'Month':'الشهر',"No deadline, I'll check monthly":'بدون موعد، سأراجعه كل شهر','My goal':'هدفي','Another goal for this area':'هدف آخر في هذا المجال','How I’ll measure it':'كيف سأقيسه','a number, or “it happened”':'رقم، أو «تحقّق»','Deadline':'الموعد',
'Steps on the way, with months':'خطوات على الطريق، مع الأشهر','e.g. save the budget by May, book by July':'مثل: توفير الميزانية في مايو، والحجز في يوليو','One small habit that moves it forward':'عادة صغيرة تقرّبني من الهدف','It becomes a habit on your dashboard':'تظهر في صفحة العادات','e.g. Read 1 page of Quran daily':'مثل: قراءة صفحة من القرآن يوميًا','If I fall behind, I will…':'إذا تأخرت، سوف…','Tap the goal on your dashboard to see it':'تظهر بلمسة على الهدف في صفحة الأهداف','e.g. read 2 pages on Friday':'مثل: أقرأ صفحتين يوم الجمعة',
'About you':'عنّي','Your first name':'الاسم الأول','e.g. Sara':'مثل: سارة','Three feelings you want most days':'ثلاثة مشاعر أريدها في معظم الأيام','calm, confident, energised':'هدوء، ثقة، نشاط','Pick your style':'اختيار الألوان',
'One per line, e.g. Ran 5 km without stopping':'كل إنجاز في سطر، مثل: جريت 5 كم دون توقف','They go into your small wins':'تظهر في الإنجازات الصغيرة','What are you letting go of?':'ما الذي أريد التخلي عنه؟','a habit, a fear, a thing or a pattern':'عادة، أو خوف، أو شيء، أو نمط',
'Who you are becoming':'من أصبح','prays on time':'أصلّي في الوقت','moves her body every day':'أتحرك كل يوم','saves before she spends':'أدّخر قبل أن أصرف','Your word of the year':'كلمتي لهذه السنة','Steady':'ثبات','By when':'الموعد','Why it matters':'لماذا يهمّني','to feel strong and show my daughter what’s possible':'لأشعر بالقوة وأكون قدوة لعائلتي','Three milestones on the way':'ثلاث محطات على الطريق',
'Your six life areas':'مجالات حياتي الستة','Open each area you want to focus on this year. Leave the goal empty to skip an area, and press':'كل مجال يُفتح بلمسة. يمكن ترك الهدف فارغًا لتخطي المجال، ولأكثر من هدف يوجد زر','+ Add another goal':'+ إضافة هدف آخر','for more than one.':'.',
'Hard to measure?':'هدف يصعب قياسه؟',"For a trip or an experience, the measure is “it happened” and the deadline is the month you want it. Break it into steps, like saving, booking and going. For a feeling, like feeling calm, choose “No deadline, I'll check monthly” and use your life balance score.":'في الرحلات والتجارب يكون القياس «تحقّق»، والموعد هو الشهر المطلوب، مع خطوات مثل الادخار ثم الحجز ثم السفر. أما المشاعر، مثل الهدوء، فيناسبها خيار «بدون موعد، سأراجعه كل شهر» مع درجة توازن الحياة.',
'Where am I now?':'أين أنا الآن؟','Write it as if it has already happened':'بصيغة الحاضر، كأنه تحقّق','Savings target in AED (fills your savings jar)':'هدف الادخار بالدرهم (يظهر في الحصّالة)',
'Islamic and spiritual':'الإيمان والروحانيات','Money and career':'المال والعمل','Personal brand':'العلامة الشخصية','Fitness and health':'اللياقة والصحة','Experiences and possessions':'التجارب والمقتنيات','Education and growth':'التعلّم والتطور',
'Ideas: Quran reading or memorising, salah on time, morning and evening athkar, charity, Umrah.':'أفكار: قراءة القرآن أو حفظه، الصلاة في وقتها، أذكار الصباح والمساء، الصدقة، العمرة.','Ideas: Income or savings target, promotion, a business launch, paying off debt, an investment.':'أفكار: هدف للدخل أو الادخار، ترقية، إطلاق مشروع، سداد دين، استثمار.','Ideas: What you want to be known for, platform, posting rhythm, audience size, a collaboration.':'أفكار: المجال الذي أريد أن أُعرف به، المنصة، وتيرة النشر، عدد المتابعين، تعاون.','Ideas: Weight, strength, a race, steps, sleep, water, energy.':'أفكار: الوزن، القوة، سباق، الخطوات، النوم، الماء، الطاقة.','Ideas: A trip, an adventure, a car, a home, an experience with family.':'أفكار: رحلة، مغامرة، سيارة، بيت، تجربة مع العائلة.','Ideas: A course, a certificate, books to read, a language, a new skill.':'أفكار: دورة، شهادة، كتب، لغة، مهارة جديدة.',
'Support and rewards':'الدعم والمكافأة','Who will cheer you on?':'من سيشجعني؟','My sister':'أختي','How will you celebrate your big goal?':'كيف سأحتفل بهدفي الكبير؟','A spa day':'يوم في السبا','Your monthly check-in day':'يوم المراجعة الشهرية','A day of the month, 1 to 28':'يوم من الشهر، من 1 إلى 28',
'Remove the sample entries (gratitude, habits, wins, savings, sample vision board)':'مسح الأمثلة (الامتنان، العادات، الإنجازات، الادخار، لوحة الأحلام)','Update my page ♡':'تحديث صفحتي ♡','Fill my page ♡':'تعبئة صفحتي ♡','Your habits, streaks, goal progress and wins stay as they are.':'العادات والأيام المتتالية وتقدّم الأهداف والإنجازات تبقى كما هي.','Saved as you type':'يُحفظ أثناء الكتابة','Add your big goal or at least one life area goal first.':'يلزم أولًا كتابة الهدف الكبير أو هدف واحد على الأقل.',
/* new year */
'· view only':'· للعرض فقط','Past years:':'السنوات السابقة:',
/* footer */
'Believe ♡ Plan ♡ Act ♡ Grow ♡ Repeat':'إيمان ♡ خطة ♡ عمل ♡ نمو ♡ استمرار','Built by Arwa Abboud · Free for personal use · Your entries stay on your device (':'إعداد أروى عبود · مجاني للاستخدام الشخصي · كل ما يُكتب يبقى على الجهاز (','privacy':'الخصوصية',') · Help or business:':') · للمساعدة أو الأعمال:',
/* example gratitude entries */
"My mum's laugh on the phone":'ضحكة أمي على الهاتف','A slow coffee before work':'قهوة هادئة قبل العمل','Finishing my run in the rain':'إكمال الجري تحت المطر','Fajr on time':'صلاة الفجر في وقتها',"My daughter's drawing":'رسمة ابنتي','A kind message from a friend':'رسالة لطيفة من صديق','Fresh bread from the bakery':'خبز طازج من المخبز','Sunset on the drive home':'الغروب في طريق العودة','Health to train today':'الصحة لأتمرن اليوم','A quiet evening at home':'مساء هادئ في البيت','Learning something new':'تعلّم شيء جديد','My sister visiting':'زيارة أختي','Clean sheets':'سرير مرتب ونظيف','A good book chapter':'فصل جميل من كتاب','Rain on the window':'المطر على النافذة','Finishing a hard task':'إنهاء مهمة صعبة','Dinner with family':'عشاء مع العائلة','A walk on the beach':'مشي على الشاطئ','Being able to give sadaqah':'القدرة على التصدق','A warm shower after a long day':'حمّام دافئ بعد يوم طويل','My cosy blanket':'بطانيتي الدافئة','A client who said thank you':'عميل قال شكرًا','Laughing until I cried':'الضحك حتى الدموع','Hearing the adhan':'سماع الأذان','My strong legs':'قوة ساقيّ','A new recipe that worked':'وصفة جديدة نجحت','Time to read Quran':'وقت لقراءة القرآن','My plants growing':'نباتاتي وهي تكبر',"A good night's sleep":'نوم هانئ','A hug from my daughter':'حضن ابنتي','Cool morning air':'هواء الصباح البارد','My teachers':'أساتذتي','Friday family lunch':'غداء الجمعة مع العائلة','Feeling calm today':'الشعور بالهدوء اليوم','A message from an old friend':'رسالة من صديق قديم','The smell of oud':'رائحة العود','Sunrise over the sea':'الشروق على البحر','My car starting first time':'سيارتي اشتغلت من أول مرة','A productive morning':'صباح مثمر','Tea with mint':'شاي بالنعناع'
};
const T=s=>D[s]||s;
const leaves=n=>n==1?'ورقة واحدة':n==2?'ورقتان':n>=3&&n<=10?n+' أوراق':n+' ورقة';
/* Texts with a number, a date or the person's own words inside */
const P=[
[/^By (.+) (\d{4})$/,'بحلول $1 $2'],[/^Why: ([\s\S]*)$/,'لماذا؟ $1'],[/^Steps: ([\s\S]*)$/,'الخطوات: $1'],
[/^([\d,.]+) AED$/,'$1 درهم'],[/^of ([\d,.]+) AED$/,'من $1 درهم'],[/^(\d+%) done$/,'اكتمل $1'],
[/^of (\d+) days in (\d+)$/,'من $1 يومًا في $2'],[/^of 365 days$/,'من 365 يومًا'],[/^(\d+) lea(?:f|ves)$/,(m,n)=>leaves(+n)],[/^Your (\d+) tree ♡$/,'شجرة $1 ♡'],
[/^(.+) \(now\)$/,'$1 (الآن)'],[/^(.+) \(this month\)$/,'$1 (هذا الشهر)'],[/^(.+) \(this year\)$/,'$1 (هذه السنة)'],
[/^Updated (.+)$/,'آخر تحديث $1'],[/^Scores at the end of (.+)$/,'الدرجات في نهاية $1'],[/^dashed line is (.+)$/,'الخط المتقطع: $1'],[/^Life balance wheel: (.+)$/,'عجلة توازن الحياة: $1'],[/^(.+) score$/,(m,a)=>'درجة '+T(a)],
[/^My check-in day: the (\d+)\w\w of each month ♡$/,'يوم المراجعة: يوم $1 من كل شهر ♡'],
[/^Part (\d)$/,'الجزء $1'],[/^Look back on (\d+)$/,'نظرة على $1'],[/^Three wins from (\d+) you are proud of$/,'ثلاثة إنجازات من $1 أفتخر بها'],[/^What did (\d+) teach you about yourself\?$/,'ماذا علّمتني سنة $1 عن نفسي؟'],
[/^Finish the sentence three times: “In (\d+) I am becoming a woman who\.\.\.”$/,'ثلاث إجابات لهذه الجملة: «في $1، أنا...»'],[/^Your one big goal for (\d+)$/,'هدفي الكبير لسنة $1'],[/^Milestone (\d)$/,'المحطة $1'],[/^Goal (\d)$/,'الهدف $1'],[/^Remove goal (\d)$/,'حذف الهدف $1'],
[/^My vision: what does a 10 look like by December (\d+)\?$/,'رؤيتي: كيف تبدو الدرجة 10 في ديسمبر $1؟'],
[/^You're looking at your (\d+) page$/,'هذه صفحة سنة $1'],[/^Back to my (\d+) page$/,'العودة إلى صفحة $1'],[/^Ready for (\d+)\? ✦$/,'هل حان وقت $1؟ ✦'],[/^Keep your (\d+) page to look back on, and start (\d+) fresh\. Your habits, gratitude, reflections and gallery stay\.$/,'صفحة $1 تبقى محفوظة للرجوع إليها، وتبدأ $2 من جديد. العادات والامتنان والتأملات والمعرض تبقى كما هي.'],[/^Start my (\d+) ✦$/,'بدء سنة $1 ✦'],[/^Tap again to start (\d+)$/,'لمسة أخرى لبدء $1'],[/^My (\d+) ›$/,'سنة $1 ›'],
[/^Version (.+)$/,'الإصدار $1'],
[/^Progress for (.+)$/,(m,a)=>'التقدم في: '+(V.own?a:T(a))],[/^Mark (.+) done$/,(m,a)=>'تم: '+(V.own?a:T(a))],[/^Change the picture for (.+)$/,'تغيير صورة: $1'],[/^Remove (.+)$/,'حذف: $1'],[/^(\d+) days? in a row$/,'$1 أيام متتالية']
];
const one=s=>{if(Object.prototype.hasOwnProperty.call(D,s))return D[s];for(const [re,to] of P)if(re.test(s))return s.replace(re,to);return null};
const tr=s=>{const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s),k=m[2].replace(/\s+/g,' ');if(!k||!/[A-Za-z]/.test(k))return null;
 let o=one(k);if(o==null&&k.includes(' · ')){const a=k.split(' · '),i=a.findIndex(x=>/^Why: /.test(x));
  const parts=i>=0?[...a.slice(0,i),a.slice(i).join(' · ')]:a;let hit=false;o=parts.map(x=>{const y=one(x);if(y!=null)hit=true;return y??x}).join(' · ');if(!hit)o=null}
 return o==null?null:m[1]+o.replace(/\d+%/g,'\u2066$&\u2069')+m[3]};
V.ts=s=>typeof s==='string'?(one(s)??s):s;
/* Big title: "My Dream Life" / "Sara's Dream Life" */
V.title=nm=>{const w=document.getElementById('who'),b=document.getElementById('sbName'),y=document.querySelector('h1 .py');if(!w)return;
 w.textContent=nm?'حياة أحلام':'حياة';w.nextSibling.nodeValue=' '+(nm||'أحلامي')+' ';
 const Y=()=>{if(b)b.textContent=(nm?nm+' ':'سنتي ')+(y?y.textContent:'')+' ♡'};Y();document.addEventListener('DOMContentLoaded',Y)};

/* The person's own words are never translated */
const OWN='#who,#sbName,#habits td:first-child:not(.sub),#wins li>span,#recent li,#zt,#picked,.vi .w,#rv,#rr,#rs,h1';
const OWNQ='#bigGoal,#goals li>div>b,#goals .gb>b,#goals .gbub,.extra,#ms b';
const skip=n=>{const p=n.parentElement;if(!p)return true;if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName))return true;
 if(p.id==='picked')return !/^Each day adds/.test(n.nodeValue.trim());return p.matches(OWN)||(V.own&&p.matches(OWNQ))};
const doT=n=>{if(skip(n))return;const o=tr(n.nodeValue);if(o!=null&&o!==n.nodeValue)n.nodeValue=o};
const AT=['placeholder','aria-label','title','alt'];
const doA=(e,a)=>{const v=e.getAttribute(a);if(!v||e.closest('.vi'))return;const o=tr(v);if(o!=null&&o!==v)e.setAttribute(a,o)};
const walk=r=>{if(r.nodeType===3)return doT(r);if(r.nodeType!==1)return;const w=document.createTreeWalker(r,5);let n=r;do{if(n.nodeType===3)doT(n);else for(const a of AT)if(n.hasAttribute(a))doA(n,a)}while(n=w.nextNode())};
new MutationObserver(ms=>ms.forEach(m=>{if(m.type==='childList')m.addedNodes.forEach(walk);else if(m.type==='characterData')doT(m.target);else doA(m.target,m.attributeName)})).observe(H,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
document.addEventListener('DOMContentLoaded',()=>{document.title='لوحة أحلامي التفاعلية'});

/* Right to left layout and Arabic letters */
const c=document.createElement('style');const A='html[dir=rtl] body',N=':not(.w,.fonts>button,.skins i)';
c.textContent=`
${A} *{letter-spacing:0!important}
${A}[data-font=hand] ${N},${A} .fonts button[data-f=hand]{font-family:"Patrick Hand","Playpen Sans Arabic",cursive!important}
${A}[data-font=script] ${N},${A} .fonts button[data-f=script]{font-family:"Dancing Script","Aref Ruqaa",cursive!important}
${A}[data-font=serif] ${N},${A} .fonts button[data-f=serif]{font-family:"Playfair Display","Amiri",Georgia,serif!important}
${A}[data-font=modern] ${N},${A} .fonts button[data-f=modern]{font-family:Nunito,"Tajawal",sans-serif!important}
${A} h1{line-height:1.35}${A} .c>h2,${A} .htop>h2{left:auto;right:18px;line-height:1.4;transform:rotate(1.5deg)}
${A} .htop>h2{top:-14px}
${A} .habits td:first-child{text-align:right;padding-right:0;padding-left:6px}
${A} .pol .x{right:auto;left:-10px}${A} .zx{right:auto;left:12%}
${A} .wins li::before{margin:0 0 0 2px}${A} .wins{padding-right:0;padding-left:6px}
${A} .recent span{margin:0 0 0 6px}
${A} :is(.wform b,.qf .rng b,.gpr b){text-align:left}
${A} .gpr input{background:linear-gradient(270deg,var(--c,var(--p)) var(--v,0%),var(--line) var(--v,0%))}
${A} .hwks button{text-align:right}${A} .hwks button i{background:linear-gradient(270deg,var(--p2) var(--p),var(--line) var(--p))}
${A} .gbub::before{left:auto;right:22px}
${A} .rem #ra{margin:4px 0 12px auto;max-height:150px}${A} .rem #ra:not([hidden])+#rv{display:none}
${A} .rem:not(.inar) :is(#rv,#rr){direction:ltr;text-align:left;display:block}${A} .rem:not(.inar) cite{direction:ltr;text-align:right}
${A} .board,${A} .cstage{direction:ltr}${A} .board .hint{direction:rtl}${A} .vi .w{unicode-bidi:plaintext;line-height:1.35}
${A} :is(#bigGoal,.gbub,#zt,#picked,.wins li>span,#ms b,#goals b,.habits td:first-child){unicode-bidi:plaintext}
${A} .tx:is(.s0,.s3) .w{font-family:"Playfair Display","Amiri",serif}${A} .tx.s2 .w{font-family:"Playfair Display","Amiri",serif;font-style:normal}
${A} .tx:is(.s1,.s4) .w{font-family:"Archivo Black","Tajawal",sans-serif}${A} .tx.s5 .w{font-family:"Dancing Script","Aref Ruqaa",cursive}
#gearBtn{right:auto!important;left:12px}#gearPanel{margin-left:0!important;margin-right:auto}
#langBtn{left:auto;right:12px;font-family:Nunito,sans-serif!important}
@media(min-width:900px){
 ${A}{padding-left:0;padding-right:220px}#langBtn{right:auto;left:66px}
 ${A} .tabs{left:auto;right:0;border-width:0 0 0 2px;box-shadow:-6px 0 18px -14px rgba(0,0,0,.25)}}
@media(max-width:700px){${A} .tabs.tabs{-webkit-mask-image:linear-gradient(270deg,#000 85%,transparent);mask-image:linear-gradient(270deg,#000 85%,transparent)}}
`;
document.addEventListener('DOMContentLoaded',()=>document.head.append(c));document.head.append(c);
})();
