(() => {
  const dictionary = {
    'Skip to content':'انتقل إلى المحتوى','AL SHARQ':'الشرق','INDUSTRIAL CITY':'المدينة الصناعية',
    'Home':'الرئيسية','Masterplan':'المخطط العام','The city':'المدينة','Presentation':'العرض التعريفي',
    'Explore the land':'استكشف الأراضي','AL SHARQ INDUSTRIAL CITY':'مدينة الشرق الصناعية',
    'Space for':'مساحة','what comes':'لطموحك','next.':'القادم.',
    'Your next business move starts with the right location. Explore Al Sharq Industrial City and discover where your plans could take shape.':'خطوتك القادمة في الأعمال تبدأ بالموقع المناسب. استكشف مدينة الشرق الصناعية واكتشف المكان الذي يمكن أن تتحقق فيه خططك.',
    'Explore the masterplan':'استكشف المخطط العام','Discover Al Sharq':'اكتشف الشرق',
    'LAND. OPPORTUNITY. PERSPECTIVE.':'أرض. فرصة. رؤية.','SCROLL TO EXPLORE':'مرّر للاستكشاف',
    'AL SHARQ / MASTERPLAN':'الشرق / المخطط العام','/ A NEW PERSPECTIVE':'/ رؤية جديدة',
    'THE BIGGER PICTURE':'الصورة الأشمل','Your next move.':'خطوتك القادمة.','A clearer view.':'رؤية أوضح.',
    'Make room for your next business move.':'امنح خطوتك القادمة في الأعمال مساحة للنمو.',
    'Starting something new or planning your next move? Explore the city, shortlist plots, and bring a clearer brief to your next property conversation.':'هل تبدأ مشروعًا جديدًا أو تخطط لخطوتك القادمة؟ استكشف المدينة وحدّد الأراضي المناسبة لتناقش خياراتك العقارية برؤية أوضح.',
    'Get to know the city':'تعرّف على المدينة','YOUR AMBITION':'طموحك','Space for your':'مساحة لفصل','next chapter.':'جديد من نجاحك.',
    'Planning a new venture or a business move? Discover the possibilities at Al Sharq Industrial City.':'هل تخطط لمشروع جديد أو لنقل أعمالك؟ اكتشف الإمكانات في مدينة الشرق الصناعية.',
    'Discover the city':'اكتشف المدينة','YOUR LOCATION':'موقعك','Your business.':'أعمالك.','Your priorities.':'أولوياتك.',
    'Explore plot locations with your operational needs and future plans in mind.':'استكشف مواقع الأراضي بما يتناسب مع احتياجات أعمالك وخططك المستقبلية.',
    'Explore the plots':'استكشف الأراضي','YOUR PERSPECTIVE':'رؤيتك','Picture your':'تخيّل','business here.':'أعمالك هنا.',
    'Get to know Al Sharq and imagine the next chapter of your business.':'تعرّف على الشرق وتخيّل المرحلة القادمة من أعمالك.',
    'Watch the introduction':'شاهد العرض التعريفي','THE AL SHARQ PRESENTATION':'العرض التعريفي لمدينة الشرق',
    'A place.':'مكان.','A plan.':'خطة.','A possibility.':'فرصة.','View presentation':'شاهد العرض','DISCOVER AL SHARQ':'اكتشف الشرق',
    'A new perspective on industrial land.':'رؤية جديدة للأراضي الصناعية.','A project of':'أحد مشاريع',
    'Yousuf Mohammed Al Dossary Real Estate Investment':'يوسف محمد الدوسري للاستثمارات العقارية',
    '© 2026 Al Sharq Industrial City':'© 2026 مدينة الشرق الصناعية',
    '01 / THE CITY':'01 / المدينة','Start with a place.':'البداية من المكان.','Imagine the possibilities.':'تخيّل الإمكانات.',
    'Al Sharq Industrial City, brought into perspective.':'اكتشف مدينة الشرق الصناعية برؤية أشمل.',
    'Open interactive plan':'افتح المخطط التفاعلي','A CLOSER LOOK':'نظرة أقرب','Discover the city.':'اكتشف المدينة.','Picture the possibilities.':'تخيّل الفرص.',
    'Factories':'المصانع','Warehouses':'المستودعات','Transport & Logistics':'النقل والخدمات اللوجستية','Housing':'السكن','Government Services':'الخدمات الحكومية','Commercial':'الأنشطة التجارية',
    'Your business comes first.':'أعمالك أولًا.','Find its next address.':'اختر عنوانها القادم.',
    'A property decision starts with what your business needs. Explore Al Sharq with your operation, your priorities, and your next chapter in mind.':'يبدأ القرار العقاري من احتياجات أعمالك. استكشف الشرق وفقًا لطبيعة نشاطك وأولوياتك وخططك القادمة.',
    'A PLACE FOR YOUR PLANS':'مكان لخططك','Imagine your':'تخيّل','operation here.':'نشاطك هنا.',
    'From a new venture to a change of location, start with the space your team and operation need—not just a plot number.':'سواء كنت تؤسس مشروعًا جديدًا أو تغيّر موقعك، ابدأ بالمساحة التي يحتاجها فريقك ونشاطك، لا بمجرد رقم قطعة أرض.',
    'A CLEARER SHORTLIST':'خيارات أكثر وضوحًا','Put location':'ضع الموقع','in perspective.':'في الصورة الأشمل.',
    'See plots in the context of the wider masterplan. Compare positions and note the locations you want to discuss.':'تعرّف على الأراضي ضمن المخطط العام. قارن المواقع وحدّد الخيارات التي ترغب في مناقشتها.',
    'A FOCUSED NEXT STEP':'خطوة قادمة واضحة','Turn interest':'حوّل اهتمامك','into a conversation.':'إلى حوار.',
    'Bring your preferred lot numbers and requirements to the project team. Confirm suitability, current availability, and leasing terms before you decide.':'شارك فريق المشروع أرقام الأراضي التي تفضّلها ومتطلباتك. تأكّد من ملاءمتها وتوافرها الحالي وشروط التأجير قبل اتخاذ قرارك.',
    'Find your place':'اختر موقعك','02 / PRESENTATION':'02 / العرض التعريفي','The bigger picture.':'الصورة الأشمل.','In motion.':'تنبض بالحياة.',
    'An introduction to Al Sharq Industrial City. Follow the plan from the city scale down to your next location.':'تعرّف على مدينة الشرق الصناعية، واستكشف المخطط من الرؤية الشاملة للمدينة إلى موقعك القادم.',
    'AL SHARQ / AN ANIMATED INTRODUCTION':'الشرق / جولة تعريفية','Room to':'مساحة','look ahead.':'للمستقبل.',
    'A new perspective on the land.':'رؤية جديدة للأرض.','Play introduction':'تشغيل العرض','Pause':'إيقاف مؤقت','Resume':'متابعة','Replay':'إعادة العرض','Restart ↺':'إعادة البدء ↺',
    'ANIMATED MASTERPLAN OVERVIEW':'جولة في المخطط العام','THE PROJECT FILM':'فيلم المشروع',
    'The bigger picture':'الصورة الأشمل','Find your perspective':'اكتشف رؤيتك','Your next chapter':'مرحلتك القادمة',
    'TAKE THE NEXT STEP':'اتخذ خطوتك القادمة','From the big picture':'من الصورة الأشمل','to your place in it.':'إلى موقعك فيها.',
    '01 / THE BIGGER PICTURE':'01 / الصورة الأشمل','02 / FIND YOUR PERSPECTIVE':'02 / اكتشف رؤيتك','03 / YOUR NEXT CHAPTER':'03 / مرحلتك القادمة',
    'Every plot.':'كل قطعة أرض.','A possibility.':'فرصة.','Explore the land. Discover the possibilities.':'استكشف الأرض. اكتشف الفرص.',
    'Your next move.':'خطوتك القادمة.','Starts here.':'تبدأ هنا.','Open the masterplan and find your place.':'افتح المخطط العام واختر موقعك.',
    'A closer look at the city.':'نظرة أقرب إلى المدينة.','Explore another perspective on Al Sharq Industrial City.':'استكشف مدينة الشرق الصناعية من منظور آخر.',
    'THE MASTERPLAN':'المخطط العام','Find your':'اكتشف','perspective.':'رؤيتك.','Explore the land. Find your place.':'استكشف الأراضي. اختر موقعك.',
    'Al Sharq home':'الصفحة الرئيسية لمدينة الشرق','Main navigation':'التنقل الرئيسي','Discover more':'اكتشف المزيد',
    'Play animated introduction':'تشغيل الجولة التعريفية','Replay presentation':'إعادة العرض','Pause presentation':'إيقاف العرض مؤقتًا','Resume presentation':'متابعة العرض',
    'Al Sharq city presentation':'العرض التعريفي لمدينة الشرق',
    'Al Sharq Industrial City masterplan':'المخطط العام لمدينة الشرق الصناعية',
    'Animated view of the Al Sharq masterplan':'عرض متحرك للمخطط العام لمدينة الشرق',
    'Open Al Sharq presentation':'افتح العرض التعريفي لمدينة الشرق',
    'The presentation could not load. Please try again later.':'تعذّر تحميل العرض. يرجى المحاولة لاحقًا.',
    'The project film could not load. You can watch the animated overview below.':'تعذّر تحميل فيلم المشروع. يمكنك مشاهدة الجولة التعريفية أدناه.'
  };
  const key='lotInventoryLang', originals=new WeakMap(), attributes=new WeakMap();
  let lang='en';try{lang=localStorage.getItem(key)==='ar'?'ar':'en';}catch(e){}
  const master=document.body.classList.contains('explorer-page');
  const scopes=()=>master?[...document.querySelectorAll('.site-header,.explorer-heading')]:[document.body];
  const header=document.querySelector('.site-header');
  const actions=document.createElement('div');actions.className='header-actions';
  const cta=header.querySelector('.nav-cta');if(cta)actions.append(cta);
  const toggle=document.createElement('button');toggle.type='button';toggle.className='language-toggle';actions.append(toggle);header.append(actions);
  const observer=new MutationObserver(()=>{observer.disconnect();translate();watch();});
  function watch(){scopes().forEach(s=>observer.observe(s,{subtree:true,childList:true,characterData:true}));}
  function translate(){
    document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
    toggle.textContent=lang==='ar'?'English':'العربية';toggle.lang=lang==='ar'?'en':'ar';
    toggle.setAttribute('aria-label',lang==='ar'?'Switch to English':'التبديل إلى العربية');
    scopes().forEach(scope=>{
      const walker=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);
      let node;while(node=walker.nextNode()){
        if(node.parentElement.closest('script,style,svg,.language-toggle'))continue;
        const current=node.nodeValue, saved=originals.get(node);
        let source=saved && (current===saved.en || current===saved.ar)?saved.en:current;
        const translated=dictionary[source.trim()];if(!translated)continue;
        const ar=source.replace(source.trim(),translated);originals.set(node,{en:source,ar});node.nodeValue=lang==='ar'?ar:source;
      }
      scope.querySelectorAll('[alt],[aria-label]').forEach(el=>{
        if(el===toggle)return;
        let saved=attributes.get(el)||{};
        ['alt','aria-label'].forEach(attr=>{if(!el.hasAttribute(attr))return;let value=el.getAttribute(attr);let source=saved[attr] && (value===saved[attr] || value===dictionary[saved[attr]] )?saved[attr]:value;saved[attr]=source;if(dictionary[source])el.setAttribute(attr,lang==='ar'?dictionary[source]:source);});attributes.set(el,saved);
      });
    });
    if(!master){const page=location.pathname.split('/').pop();const title=page==='city.html'?'المدينة':page==='presentation.html'?'العرض التعريفي':'الرئيسية';document.title=lang==='ar'?title+' | مدينة الشرق الصناعية':englishTitle;}
  }
  const englishTitle=document.title;
  function set(next,notify=true){lang=next==='ar'?'ar':'en';try{localStorage.setItem(key,lang);}catch(e){}observer.disconnect();translate();watch();if(notify)window.dispatchEvent(new CustomEvent('site-language-change',{detail:lang}));}
  window.SiteLanguage={set, get:()=>lang};toggle.addEventListener('click',()=>set(lang==='en'?'ar':'en'));
  window.addEventListener('storage',e=>{if(e.key===key)set(e.newValue);});
  set(lang);
})();
