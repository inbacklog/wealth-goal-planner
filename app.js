/* Wealth Goal Planner · UI, localisation, local saves and sharing.
 * Uses only browser APIs. No analytics, accounts or external scripts.
 */
(function () {
  'use strict';
  const E = window.WealthEngine;
  const $ = id => document.getElementById(id);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const COFFEE_URL = 'https://buymeacoffee.com/inbacklog';
  const card = $('supportCard');
  const PUBLIC_URL = 'https://inbacklog.github.io/wealth-goal-planner/';
  const PREF_KEY = 'wealth-goal-planner:prefs:v1';
  const SAVE_KEY = 'wealth-goal-planner:scenarios:v1';
  const T = {
    el: {
      scrollHint:'Σύρε οριζόντια για περισσότερες αποδόσεις →',skip:'Πήγαινε στον υπολογιστή',how:'Πώς λειτουργεί',eyebrow:'ΟΙ ΣΤΟΧΟΙ ΣΟΥ, ΣΕ ΑΡΙΘΜΟΥΣ',
      heroTitle:'Το αύριο ξεκινά<br>από <em>ένα απλό πλάνο.</em>',heroCopy:'Όρισε έναν στόχο αποταμίευσης και σύγκρινε σενάρια με διαφορετικές καταβολές και αποδόσεις.',
      privacyShort:'Χωρίς εγγραφή. Χωρίς συνδρομή.<br><strong>Οι υπολογισμοί μένουν στη συσκευή σου.</strong>',
      modeTime:'Πότε φτάνω στον στόχο;',modeContribution:'Πόσα χρειάζεται να βάζω;',reset:'Επαναφορά',yourPlan:'Το πλάνο σου',live:'Ζωντανά',
      target:'Πόσα θέλω να φτάσω',targetHint:'Ο τελικός σου στόχος',start:'Πόσα έχω ήδη',contribution:'Πόσα θα προσθέτω',month:'Μήνα',year:'Έτος',
      endPeriod:'Στο τέλος κάθε περιόδου',yearsTarget:'Σε πόσα χρόνια θέλω να φτάσω',yearsUnit:'χρόνια',solveHint:'Υπολογίζουμε την απαραίτητη καταβολή.',
      returnRate:'Ετήσια απόδοση που υποθέτω',returnHint:'Υπόθεση, όχι υπόσχεση.',advanced:'Λίγο πιο αναλυτικά',realTarget:'Στόχος σε σημερινά χρήματα',
      realHint:'Αύξηση του στόχου για να καλύπτει τον πληθωρισμό.',inflation:'Πληθωρισμός / έτος',fee:'Έξοδα / έτος',increase:'Αύξηση καταβολής / έτος',maxYears:'Όριο αναζήτησης',
      feeHint:'Η απόδοση πιο πάνω είναι πριν από τα έξοδα. Μην τα αφαιρείς δύο φορές. Δεν υπολογίζονται φόροι ή αναλήψεις.',
      inputFoot:'Δεν χρειάζεται να ξέρεις από επενδύσεις. Άλλαξε ένα ποσό και δες τη διαφορά.',estimatedGoal:'Ο ΣΤΟΧΟΣ ΣΟΥ, ΥΠΟΘΕΤΙΚΑ, ΣΕ',
      balance:'Τελικό ποσό',ownMoney:'Δικά σου χρήματα',ownSub:'Αρχικό + καταβολές',growth:'Κέρδος / ζημιά',growthSub:'Μετά τα έξοδα, πριν φόρους',
      yourJourney:'Η ΔΙΑΔΡΟΜΗ ΣΟΥ',chartTitle:'Κάθε μικρό βήμα μετράει.',chartTag:'Υποθετική εξέλιξη',portfolio:'Χαρτοφυλάκιο',goal:'Στόχος',
      share:'Μοιράσου το πλάνο',save:'Κράτησε το σενάριο',disclaimer:'Μαθηματικό σενάριο, όχι πρόβλεψη. Οι πραγματικές αποδόσεις μεταβάλλονται και μπορεί να υπάρξουν ζημιές.',
      whatIf:'ΚΑΙ ΑΝ ΑΛΛΑΞΩ ΚΑΤΙ;',scenarioTitle:'Μικρές αλλαγές, διαφορετικά σενάρια.',tryCell:'Πάτησε ένα κελί για δοκιμή',
      savedEyebrow:'ΓΙΑ ΝΑ ΤΑ ΣΥΓΚΡΙΝΕΙΣ',savedTitle:'Τα σενάριά σου',clearSaved:'Διαγραφή όλων',savedHint:'Μόνο σε αυτόν τον browser. Έως 4 σενάρια — χωρίς λογαριασμό.',
      breakdown:'Δες την εξέλιξη ανά έτος',breakdownHint:'Ποσά στο τέλος κάθε έτους. Η τελευταία γραμμή μπορεί να είναι μέρος έτους.',export:'Εξαγωγή CSV',
      bottomNote:'<strong>Δεν υπάρχει μία «σωστή» απόδοση.</strong> Δοκίμασε και χαμηλότερα ποσοστά. Το εργαλείο δεν προτείνει επενδύσεις και δεν υπολογίζει την πιθανότητα να πετύχεις τον στόχο.',
      footerTag:'Λιγότερη πολυπλοκότητα. Περισσότερη εικόνα.',method:'Παραδοχές & απόρρητο',install:'Στο κινητό σου',mobileLabel:'Ο στόχος σου σε',coffeeTooltip:'Κερνάς έναν καφέ;',
      supportTitle:'Buy Me A Coffee',supportIntro:'Προαιρετική υποστήριξη αν σου φάνηκε χρήσιμο το εργαλείο.',supportBmcOpen:'Open Buy Me a Coffee',supportBmcNote:'Απλή επιλογή για τους περισσότερους χρήστες.',supportCopyAddress:'Αντιγραφή διεύθυνσης',supportSparkNote:'Χρησιμοποίησε πορτοφόλι που υποστηρίζει USDB στο Spark.',
      themeDark:'Σκούρο θέμα',themeLight:'Φωτεινό θέμα',close:'Κλείσιμο',offline:'Εκτός σύνδεσης',now:'Ήδη εκεί',today:'Σήμερα',yearsSmall:'έτη',monthsSmall:'μήνες',
      required:'ΥΠΟΘΕΤΙΚΗ ΚΑΤΑΒΟΛΗ ΠΟΥ ΧΡΕΙΑΖΕΤΑΙ',perMonth:'/ μήνα',perYear:'/ έτος',notReached:'Όχι εντός ορίου',checkInputs:'Έλεγξε τα ποσά',
      startingProgress:'του στόχου ήδη',realGoalHint:'Σε σημερινή αγοραστική δύναμη',atDeadline:'Στο τέλος του ορίζοντα',atGoal:'Στο πρώτο πέρασμα του στόχου',
      growthChart:'Υποθετική πορεία του χαρτοφυλακίου, των συνολικών καταβολών και του στόχου.',initial:'Αρχή',targetShare:'του στόχου',
      savedToast:'Το σενάριο αποθηκεύτηκε σε αυτόν τον browser.',duplicateToast:'Αυτό το σενάριο είναι ήδη αποθηκευμένο.',saveFull:'Χώρος για 4 σενάρια. Διέγραψε ένα για να προσθέσεις νέο.',
      storageError:'Ο browser δεν επιτρέπει τοπική αποθήκευση. Οι υπολογισμοί συνεχίζουν κανονικά.',scenario:'Σενάριο',load:'Φόρτωση',delete:'Διαγραφή',
      resetToast:'Επαναφέρθηκαν τα αρχικά ποσά. Τα αποθηκευμένα σενάρια δεν διαγράφηκαν.',appliedToast:'Το σενάριο εφαρμόστηκε.',sharedInvalid:'Ο σύνδεσμος περιέχει μη έγκυρες παραδοχές. Φορτώθηκαν τα αρχικά ποσά.',
      shareTitle:'Στείλε το ίδιο πλάνο',shareText:'Ο παραλήπτης θα δει ακριβώς τα ίδια ποσά και παραδοχές. Δεν χρειάζεται λογαριασμό.',sharePrivacy:'Ο σύνδεσμος περιέχει τα ποσά του σεναρίου. Μοιράσου τον μόνο με όσους θέλεις να τα δουν.',
      shareUrl:'Σύνδεσμος σεναρίου',copy:'Αντιγραφή συνδέσμου',nativeShare:'Κοινοποίηση…',copied:'Ο σύνδεσμος αντιγράφηκε.',copyManual:'Επίλεξε και αντέγραψε τον σύνδεσμο χειροκίνητα.',
      localShare:'Χρησιμοποιείς το τοπικό αρχείο. Ο σύνδεσμος θα λειτουργεί όταν δημοσιευτεί το app στο GitHub Pages.',
      coffeeTitle:'Σου φάνηκε χρήσιμο;',coffeeText:'Ένας προαιρετικός καφές βοηθά να συνεχίσουν να φτιάχνονται απλά, χρήσιμα εργαλεία σαν αυτό. Ευχαριστώ!',coffeeNote:'Η εφαρμογή παραμένει δωρεάν. Θα μεταφερθείς στο Buy Me a Coffee.',
      installTitle:'Το πλάνο σου, ένα πάτημα μακριά',installed:'Έχεις ήδη ανοίξει την εφαρμογή σε αυτόνομη λειτουργία.',installAndroid:'<strong>Android:</strong> άνοιξε το site στον Chrome. Στο μενού ⋮ επίλεξε «Εγκατάσταση εφαρμογής» ή «Προσθήκη στην αρχική οθόνη», ανάλογα με τον browser.',
      installIOS:'<strong>iPhone:</strong> άνοιξε το site στο Safari, πάτησε «Κοινοποίηση» και «Προσθήκη στην οθόνη Αφετηρίας». Αν εμφανιστεί επιλογή «Άνοιγμα ως εφαρμογή ιστού», ενεργοποίησέ την.',
      installOffline:'Μετά την επιτυχημένη πρώτη φόρτωση και αποθήκευση από τον browser, οι υπολογισμοί δουλεύουν και offline. Αν καθαριστούν τα δεδομένα του browser, χρειάζεται νέα online φόρτωση. Ο καφές και οι εξωτερικοί σύνδεσμοι χρειάζονται internet.',
      installLocal:'Η εγκατάσταση χρειάζεται το δημοσιευμένο HTTPS site. Το τοπικό HTML λειτουργεί ως υπολογιστής, όχι ως εγκατεστημένη εφαρμογή.',
      exportDone:'Το αρχείο CSV είναι έτοιμο.',emptyReturn:'Οι υποθέσεις δεν είναι πλήρεις.',returnColumn:'Ετήσια απόδοση',paymentColumn:'Καταβολή',horizonColumn:'Ορίζοντας',
      realFoot:'Ο στόχος αυξάνεται με τον επιλεγμένο πληθωρισμό. Τα ποσά στο γράφημα και οι καταβολές είναι ονομαστικά.',
      numericError:'Χρησιμοποίησε έγκυρο αριθμό στο πεδίο',allowed:'Επιτρεπόμενα',wholeYears:'Τα χρόνια πρέπει να είναι ακέραιος αριθμός.',tooLarge:'Η απαιτούμενη καταβολή ξεπερνά το όριο της εφαρμογής (1 δισ. € ανά περίοδο). Δοκίμασε διαφορετικό ορίζοντα ή παραδοχές.'
    },
    en: {
      scrollHint:'Swipe horizontally for more return scenarios →',skip:'Skip to calculator',how:'How it works',eyebrow:'YOUR GOALS, IN NUMBERS',heroTitle:'Your tomorrow starts<br>with <em>a simple plan.</em>',
      heroCopy:'Set a savings goal and compare scenarios with different contributions and rates of return.',privacyShort:'No sign-up. No subscription.<br><strong>Calculations stay on your device.</strong>',
      modeTime:'When will I reach my goal?',modeContribution:'How much should I put in?',reset:'Reset',yourPlan:'Your plan',live:'Live',
      target:'The amount I want to reach',targetHint:'Your final goal',start:'The amount I already have',contribution:'The amount I will add',month:'Month',year:'Year',endPeriod:'At the end of each period',
      yearsTarget:'How many years do I have?',yearsUnit:'years',solveHint:'We calculate the contribution needed.',returnRate:'Annual return I am assuming',returnHint:'An assumption, not a promise.',
      advanced:'A little more detail',realTarget:'Goal in today’s money',realHint:'Increase the target over time to account for inflation.',inflation:'Inflation / year',fee:'Fees / year',increase:'Contribution increase / year',maxYears:'Search limit',
      feeHint:'The return above is before fees. Do not deduct them twice. Taxes and withdrawals are not included.',inputFoot:'No investing expertise needed. Change an amount and see the difference.',
      estimatedGoal:'YOUR HYPOTHETICAL TIME TO GOAL',balance:'Final balance',ownMoney:'Your own money',ownSub:'Initial + contributions',growth:'Gain / loss',growthSub:'After fees, before tax',
      yourJourney:'YOUR JOURNEY',chartTitle:'Every small step counts.',chartTag:'Illustrative projection',portfolio:'Portfolio',goal:'Goal',share:'Share your plan',save:'Save scenario',
      disclaimer:'A mathematical scenario, not a forecast. Actual returns fluctuate and losses are possible.',whatIf:'WHAT IF SOMETHING CHANGES?',scenarioTitle:'Small changes. Different scenarios.',tryCell:'Tap a cell to try it',
      savedEyebrow:'KEEP THEM SIDE BY SIDE',savedTitle:'Your scenarios',clearSaved:'Delete all',savedHint:'Only in this browser. Up to 4 scenarios — no account needed.',
      breakdown:'See the year-by-year breakdown',breakdownHint:'End-of-year amounts. The final row may be a partial year.',export:'Export CSV',
      bottomNote:'<strong>There is no single “right” return.</strong> Try lower rates too. This tool does not recommend investments or estimate the probability of reaching your goal.',
      footerTag:'Less complexity. More clarity.',method:'Assumptions & privacy',install:'On your phone',mobileLabel:'Time to your goal',coffeeTooltip:'Buy me a coffee?',themeDark:'Dark theme',themeLight:'Light theme',
      supportTitle:'Buy Me A Coffee',supportIntro:'Optional support if you found the app useful.',supportBmcOpen:'Open Buy Me a Coffee',supportBmcNote:'Simple option for most users.',supportCopyAddress:'Copy address',supportSparkNote:'Use a wallet that supports USDB on Spark.',
      close:'Close',offline:'Offline',now:'Already there',today:'Today',yearsSmall:'yr',monthsSmall:'mo',required:'YOUR HYPOTHETICAL CONTRIBUTION',perMonth:'/ month',perYear:'/ year',notReached:'Not within limit',checkInputs:'Check your inputs',
      startingProgress:'of your goal already',realGoalHint:'In today’s purchasing power',atDeadline:'At the end of your horizon',atGoal:'At the first goal crossing',growthChart:'Illustrative portfolio value, total contributions and target over time.',
      initial:'Start',targetShare:'of the goal',savedToast:'Scenario saved in this browser.',duplicateToast:'This scenario is already saved.',saveFull:'You can keep 4 scenarios. Remove one to add another.',
      storageError:'This browser does not allow local storage. Calculations still work.',scenario:'Scenario',load:'Load',delete:'Delete',resetToast:'Default values restored. Saved scenarios are unchanged.',appliedToast:'Scenario applied.',
      sharedInvalid:'This link contains invalid assumptions. Default values were loaded.',shareTitle:'Send the same plan',shareText:'The recipient will see exactly the same amounts and assumptions. No account needed.',
      sharePrivacy:'This link contains your scenario amounts. Only share it with people you want to see them.',shareUrl:'Scenario link',copy:'Copy link',nativeShare:'Share…',copied:'Link copied.',copyManual:'Select and copy the link manually.',
      localShare:'You are using the local file. This link will work once the app is published on GitHub Pages.',coffeeTitle:'Found this useful?',coffeeText:'An optional coffee helps support more simple, useful tools like this one. Thank you!',
      coffeeNote:'The app stays free. You will open Buy Me a Coffee.',installTitle:'Your plan, one tap away',installed:'You are already using the app in standalone mode.',
      installAndroid:'<strong>Android:</strong> open the site in Chrome. From the ⋮ menu choose “Install app” or “Add to Home screen”, depending on your browser.',
      installIOS:'<strong>iPhone:</strong> open the site in Safari, tap Share, then “Add to Home Screen”. If “Open as Web App” is offered, turn it on.',
      installOffline:'After the first successful online load and browser caching, calculations also work offline. If the browser clears its data, load the site online again. Coffee and external links require internet.',
      installLocal:'Installation requires the published HTTPS website. The local HTML works as a calculator, not as an installed app.',exportDone:'Your CSV is ready.',emptyReturn:'Some assumptions are incomplete.',
      returnColumn:'Annual return',paymentColumn:'Contribution',horizonColumn:'Horizon',realFoot:'Your goal increases with the selected inflation rate. Chart values and contributions are nominal.',
      numericError:'Enter a valid number for',allowed:'Allowed',wholeYears:'Years must be whole numbers.',tooLarge:'The required contribution exceeds the app’s limit (€1 billion per period). Try a different horizon or assumptions.'
    }
  };
  function readStorage(key, fallback) {try {return JSON.parse(localStorage.getItem(key)) || fallback;} catch (_) {return fallback;}}
  function writeStorage(key, value) {try {localStorage.setItem(key, JSON.stringify(value)); return true;} catch (_) {return false;}}
  let prefs=readStorage(PREF_KEY,{}), lang=prefs.lang==='en'?'en':'el';
  let theme=['light','dark'].includes(prefs.theme)?prefs.theme:'light';
  let state={...E.DEFAULTS}, result=null, effectivePlan=null, deferredInstall=null, isValid=true;
  let toastTimer, updateTimer, announceTimer, chartGeometry=null;
  const numericKeys=Object.keys(E.LIMITS);
  let saved=readStorage(SAVE_KEY,[]);
  if (!Array.isArray(saved)) saved=[];
  saved=saved.filter(s=>{try {return typeof s.id==='string' && /^[a-z0-9-]+$/i.test(s.id) && !!E.validate(s.plan);} catch (_) {return false;}}).slice(0,4);
  const tx = key => T[lang][key] || T.el[key] || key;
  const local = () => lang==='el'?'el-GR':'en-IE';
  function number(v, decimals=0) {return new Intl.NumberFormat(local(),{maximumFractionDigits:decimals}).format(v);}
  function money(v, cents=false) {return new Intl.NumberFormat(local(),{style:'currency',currency:'EUR',minimumFractionDigits:0,maximumFractionDigits:cents?2:0}).format(v);}
  function compact(v) {return new Intl.NumberFormat(local(),{notation:'compact',maximumFractionDigits:1}).format(v);}
  function statMoney(v) {return Math.abs(v)>=10000000?new Intl.NumberFormat(local(),{style:'currency',currency:'EUR',notation:'compact',maximumFractionDigits:1}).format(v):money(v);}
  function esc(s) {return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function unit(p=state) {return tx(p.frequency==='monthly'?'perMonth':'perYear');}
  function duration(months, short=false) {
    if (months===0) return tx('today');
    if (months===null) return tx('notReached');
    const y=Math.floor(months/12),m=months%12;
    if(short) return [y?`${y} ${tx('yearsSmall')}`:'',m?`${m} ${tx('monthsSmall')}`:''].filter(Boolean).join(' · ');
    const a=y?`${y} ${lang==='el'?(y===1?'χρόνος':'χρόνια'):(y===1?'year':'years')}`:'';
    const b=m?`${m} ${lang==='el'?(m===1?'μήνας':'μήνες'):(m===1?'month':'months')}`:'';
    return [a,b].filter(Boolean).join(' '+(lang==='el'?'και':'and')+' ');
  }
  function heroDuration(months) {
    if(months===0) return esc(tx('now'));
    const y=Math.floor(months/12),m=months%12;
    if(!y) return esc(duration(months));
    return `${y} ${lang==='el'?(y===1?'χρόνος':'χρόνια'):(y===1?'year':'years')}${m?` <small>${lang==='el'?'και':'and'} ${m} ${lang==='el'?(m===1?'μήνας':'μήνες'):(m===1?'month':'months')}</small>`:''}`;
  }
  function icon(id) {return `<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;}
  function toast(message) {clearTimeout(toastTimer);$('toast').textContent=message;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,4200);}
  function applyTheme() {document.documentElement.dataset.theme=theme;$('themeIcon').setAttribute('href',theme==='dark'?'#i-sun':'#i-moon');const title=tx(theme==='dark'?'themeLight':'themeDark');$('themeBtn').title=title;$('themeBtn').setAttribute('aria-label',title);document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#101b18':'#174f42';}
  function translate() {
    document.documentElement.lang=lang;
    $$('[data-i18n]').forEach(el=>el.textContent=tx(el.dataset.i18n));
    $$('[data-i18n-html]').forEach(el=>el.innerHTML=tx(el.dataset.i18nHtml));
    $('elBtn').setAttribute('aria-pressed',lang==='el');$('enBtn').setAttribute('aria-pressed',lang==='en');
    document.title=lang==='el'?'Wealth Goal Planner – Υπολογιστής στόχου αποταμίευσης':'Wealth Goal Planner – Savings Goal Calculator';
    $('closeDialog').setAttribute('aria-label',tx('close'));
    $('supportClose').setAttribute('aria-label',tx('close'));
    $('coffeeBtn').title=tx('coffeeTooltip');$('coffeeBtn').setAttribute('aria-label',tx('coffeeTooltip'));
    $('contributionRange').setAttribute('aria-label',tx('contribution'));
    $('returnRange').setAttribute('aria-label',tx('returnRate'));
    $('yearsRange').setAttribute('aria-label',tx('yearsTarget'));
    document.querySelector('.mode-switch').setAttribute('aria-label',lang==='el'?'Τρόπος υπολογισμού':'Calculation mode');
    $$('.mini-segment').forEach(el=>el.setAttribute('aria-label',lang==='el'?'Συχνότητα καταβολής':'Contribution frequency'));
    document.querySelector('.scenarios .table-scroll').setAttribute('aria-label',lang==='el'?'Πίνακας σεναρίων, οριζόντια κύλιση':'Scenario table, scroll horizontally');
    $('insights').setAttribute('aria-label',lang==='el'?'Εναλλακτικά σενάρια':'Alternative scenarios');
    applyTheme();updateConnection();
  }
  function loadForm() {
    numericKeys.forEach(k=>$(k).value=Number(state[k].toFixed(2)));
    $('realTarget').checked=state.realTarget;
    $$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===state.mode));
    $$('[data-frequency]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.frequency===state.frequency));
    $('contributionField').hidden=state.mode!=='time';$('yearsField').hidden=state.mode==='time';$('maxYearsField').hidden=state.mode!=='time';
    syncSliders();
  }
  function syncSliders() {
    const maxC=state.frequency==='monthly'?2500:30000;
    const config=[['contributionRange','contribution',0,maxC,state.frequency==='monthly'?25:300],['returnRange','returnRate',-5,20,.5],['yearsRange','years',1,50,1]];
    for(const[id,key,min,max,step]of config){const el=$(id);el.min=Math.min(min,Number($(key).value)||0);el.max=Math.max(max,Number($(key).value)||max);el.step=step;el.value=$(key).value;const pct=(Number(el.value)-Number(el.min))/(Number(el.max)-Number(el.min))*100;el.style.setProperty('--range-pct',pct+'%');}
  }
  function invalidate(message) {
    isValid=false;$('inputError').textContent=message;$('inputError').hidden=false;
    $('results').classList.add('invalid');['insights','scenarioTable','breakdown'].forEach(id=>$(id).classList.add('invalid-related'));
    ['shareBtn','saveBtn','exportBtn'].forEach(id=>$(id).disabled=true);
    $('mobileLabel').textContent=tx('checkInputs');$('mobileValue').textContent='—';$('mobileResult').classList.add('is-error');
  }
  function fromForm() {
    const next={...state};
    for(const k of numericKeys){
      if(k==='contribution'&&state.mode==='contribution')continue;
      if(k==='years'&&state.mode==='time')continue;
      const v=$(k).value.trim();const n=Number(v);const bounds=E.LIMITS[k];
      const good=v!==''&&Number.isFinite(n)&&n>=bounds[0]&&n<=bounds[1]&&(!['years','maxYears'].includes(k)||Number.isInteger(n));
      $(k).setAttribute('aria-invalid',!good);
      if(!good){invalidate(`${tx('numericError')} «${tx(k==='years'?'yearsTarget':k)}». ${tx('allowed')}: ${number(bounds[0])}–${number(bounds[1])}.${['years','maxYears'].includes(k)?' '+tx('wholeYears'):''}`);return null;}
      next[k]=n;
    }
    next.realTarget=$('realTarget').checked;
    return E.validate(next);
  }
  function calculate(p, collect=true) {
    if(p.mode==='contribution'){
      const sol=E.solveContribution(p);
      if(sol.amount===null)throw new RangeError(tx('tooLarge'));
      return {p:{...p,contribution:sol.amount},r:sol.result,amount:sol.amount};
    }
    return {p,r:E.simulate(p,{collect}),amount:p.contribution};
  }
  function update() {
    clearTimeout(updateTimer);
    const next=fromForm();if(!next)return;
    state=next;
    try{
      const c=calculate(state);result=c.r;effectivePlan=c.p;
      isValid=true;$('inputError').hidden=true;$('results').classList.remove('invalid');['insights','scenarioTable','breakdown'].forEach(id=>$(id).classList.remove('invalid-related'));
      ['shareBtn','saveBtn','exportBtn'].forEach(id=>$(id).disabled=false);$('mobileResult').classList.remove('is-error');
      syncSliders();renderHints();renderResult();drawChart();renderInsights();renderMatrix();renderYears();renderSaved();
      clearTimeout(announceTimer);announceTimer=setTimeout(()=>$('liveResult').textContent=$('resultNumber').textContent+' '+$('resultCaption').textContent,550);
    }catch(err){invalidate(err.message||tx('emptyReturn'));}
  }
  function renderHints() {
    const p=state;
    $('startHint').textContent=number(p.start/p.target*100,1)+'% '+tx('startingProgress');
    $('targetHint').textContent=tx(p.realTarget?'realGoalHint':'targetHint');
    $('contributionUnit').textContent=unit();
    $('contributionHint').textContent=p.frequency==='monthly'?`${money(p.contribution*12,true)} ${tx('perYear')}`:`≈ ${money(p.contribution/12,true)} ${tx('perMonth')}`;
    $('advancedCount').textContent=[p.realTarget,p.fee!==0,p.increase!==0,p.maxYears!==60].filter(Boolean).length||'';
    $$('[data-set]').forEach(b=>b.classList.toggle('selected',state[b.dataset.set]===Number(b.dataset.value)));
    $('inflation').disabled=!p.realTarget;
  }
  function renderResult() {
    const p=effectivePlan,r=result,solving=state.mode==='contribution';
    $('goalChip').textContent=money(state.target)+(state.realTarget?(lang==='el'?' · σήμερα':' · today'):'');
    $('resultTitle').textContent=tx(solving?'required':'estimatedGoal');
    let caption='',explain='';
    if(solving){
      $('resultNumber').innerHTML=esc(money(p.contribution,true))+` <small>${esc(unit(p))}</small>`;
      caption=lang==='el'?`Για στόχο ${money(state.target)} σε ${state.years} χρόνια.`:`For a ${money(state.target)} goal in ${state.years} years.`;
      if(p.realTarget)caption+=lang==='el'?' Σε σημερινά χρήματα.':' In today’s money.';
      explain=lang==='el'?`Με αρχικό ποσό <strong>${money(p.start)}</strong> και σταθερή υποθετική απόδοση <strong>${number(p.returnRate,2)}%</strong>, αυτή είναι η αρχική καταβολή που χρειάζεται το μαθηματικό σενάριο.`:`With <strong>${money(p.start)}</strong> initially and a constant assumed <strong>${number(p.returnRate,2)}%</strong> annual return, this is the initial contribution required by the model.`;
    }else if(r.hitMonth===null){
      $('resultNumber').textContent=lang==='el'?`Πάνω από ${p.maxYears} χρόνια`:`More than ${p.maxYears} years`;
      caption=lang==='el'?'Ο στόχος δεν επιτυγχάνεται μέσα στο επιλεγμένο όριο.':'The goal is not reached within the selected limit.';
      explain=lang==='el'?`Τα αποτελέσματα πιο κάτω είναι στο τέλος των <strong>${p.maxYears} ετών</strong>. Δοκίμασε μεγαλύτερη καταβολή, διαφορετικό στόχο ή μεγαλύτερο όριο.`:`The results below are at the end of <strong>${p.maxYears} years</strong>. Try a larger contribution, a different goal or a longer search limit.`;
    }else if(r.hitMonth===0){
      $('resultNumber').textContent=tx('now');
      caption=lang==='el'?'Το αρχικό σου ποσό καλύπτει ήδη τον στόχο.':'Your initial amount already covers the goal.';
      explain=lang==='el'?'Δεν χρειάζεται χρόνος για να φτάσεις αυτόν τον στόχο. Αυτό δεν εγγυάται ότι η αξία θα διατηρηθεί στο μέλλον.':'No waiting is needed to meet this target. This does not guarantee that its value will be maintained in the future.';
    }else{
      $('resultNumber').innerHTML=heroDuration(r.hitMonth);
      const d=new Date();d.setMonth(d.getMonth()+r.hitMonth);
      caption=lang==='el'?`Περίπου το ${d.getFullYear()}, μόνο αν ακολουθηθούν αυτές οι παραδοχές.`:`Around ${d.getFullYear()}, only under these assumptions.`;
      explain=lang==='el'?`Ξεκινώντας με <strong>${money(p.start)}</strong>, προσθέτοντας <strong>${money(p.contribution,true)} ${unit(p)}</strong> και υποθέτοντας σταθερή ετήσια απόδοση <strong>${number(p.returnRate,2)}%</strong>.`:`Starting with <strong>${money(p.start)}</strong>, adding <strong>${money(p.contribution,true)} ${unit(p)}</strong> and assuming a constant <strong>${number(p.returnRate,2)}%</strong> annual return.`;
    }
    if(p.increase!==0)explain+=' '+(lang==='el'?`Η καταβολή αλλάζει κατά <strong>${number(p.increase,2)}%</strong> κάθε έτος, από το δεύτερο έτος.`:`Contributions change by <strong>${number(p.increase,2)}%</strong> annually, starting in year two.`);
    if(p.fee!==0)explain+=' '+(lang==='el'?`Μετά τα έξοδα, η μοντελοποιημένη απόδοση είναι <strong>${number(r.netReturn,2)}%</strong>.`:`After fees, the modelled return is <strong>${number(r.netReturn,2)}%</strong>.`);
    $('resultCaption').textContent=caption;$('resultExplain').innerHTML=explain;
    $('balanceValue').textContent=statMoney(r.balance);$('balanceValue').title=money(r.balance,true);
    $('balanceLabel').textContent=tx('balance');
    $('balanceSub').textContent=p.realTarget?(lang==='el'?`Σήμερα: ${statMoney(r.realBalance)}`:`Today: ${statMoney(r.realBalance)}`):tx(solving?'atDeadline':'atGoal');
    if(!solving&&r.hitMonth===null)$('balanceSub').textContent=lang==='el'?`Στα ${p.maxYears} έτη`:`At ${p.maxYears} years`;
    $('investedValue').textContent=statMoney(r.contributed);$('investedValue').title=money(r.contributed,true);
    $('growthValue').textContent=(r.growth>0?'+':'')+statMoney(r.growth);$('growthValue').title=money(r.growth,true);$('growthValue').classList.toggle('negative',r.growth<-.005);
    const warnings=[];
    if(p.returnRate>=10)warnings.push(lang==='el'?`Το ${number(p.returnRate,1)}% είναι απαιτητική μακροχρόνια υπόθεση, όχι εκτίμηση αγοράς. Σύγκρινε και χαμηλότερες αποδόσεις.`:`${number(p.returnRate,1)}% is a demanding long-term assumption, not a market estimate. Compare lower returns too.`);
    if(r.netReturn<0)warnings.push(lang==='el'?'Αυτό το σενάριο έχει αρνητική απόδοση μετά τα έξοδα. Οι ζημιές εμφανίζονται κανονικά.':'This scenario has a negative return after fees. Losses are shown, not hidden.');
    if(p.realTarget)warnings.push(tx('realFoot'));
    $('warning').hidden=!warnings.length;$('warning').textContent=warnings.join(' ');
    $('mobileLabel').textContent=solving?(lang==='el'?'Χρειάζονται αρχικά':'Initial contribution'):tx('mobileLabel');
    $('mobileValue').textContent=solving?money(p.contribution,true)+' '+unit(p):(r.hitMonth===null?`>${p.maxYears} ${tx('yearsSmall')}`:duration(r.hitMonth,true));
  }
  function drawChart() {
    if(!result||!isValid)return;
    const r=result,p=effectivePlan,box=$('chartWrap'),svg=$('chart');
    const w=Math.max(250,Math.round(box.clientWidth)),h=box.clientHeight;
    const left=w<400?40:53,right=15,top=16,bottom=28,plotW=w-left-right,plotH=h-top-bottom;
    const maxMonth=Math.max(r.months,1),pts=r.points;
    const rawMax=Math.max(1,...pts.map(v=>Math.max(v.balance,v.contributed,v.target)));
    const magnitude=Math.pow(10,Math.floor(Math.log10(rawMax/4)));
    const step=Math.ceil(rawMax/4/magnitude*2)/2*magnitude;
    const yMax=Math.max(step*4,1);
    const x=m=>left+plotW*m/maxMonth,y=v=>top+plotH*(1-v/yMax);
    const path=key=>pts.map((v,i)=>`${i?'L':'M'}${x(v.month).toFixed(2)},${y(v[key]).toFixed(2)}`).join(' ');
    const fill=`${path('balance')} L${x(r.months).toFixed(2)},${y(0).toFixed(2)} L${x(0).toFixed(2)},${y(0).toFixed(2)} Z`;
    let lines='';
    for(let i=0;i<=4;i++){const v=yMax*i/4,yy=y(v);lines+=`<line x1="${left}" y1="${yy}" x2="${w-right}" y2="${yy}" stroke="var(--border)" stroke-dasharray="${i?'3 5':'0'}"/><text x="${left-7}" y="${yy+3}" text-anchor="end" fill="var(--muted)" font-size="9">${esc(compact(v))}</text>`;}
    const tickMonths=[...new Set([0,Math.round(r.months/3),Math.round(2*r.months/3),r.months])];
    for(const m of tickMonths){lines+=`<text x="${x(m)}" y="${h-6}" text-anchor="${m===0?'start':m===r.months?'end':'middle'}" fill="var(--muted)" font-size="9">${m===0?esc(tx('initial')):esc(number(m/12,1)+' '+tx('yearsSmall'))}</text>`;}
    svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    svg.innerHTML=`<title id="svgTitle">${esc(tx('chartTitle'))}</title><desc id="svgDesc">${esc(tx('growthChart'))}</desc><defs><linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--growth)" stop-opacity="0.18"/><stop offset="100%" stop-color="var(--growth)" stop-opacity="0.015"/></linearGradient></defs>${lines}<text x="${left-7}" y="9" text-anchor="end" fill="var(--muted)" font-size="9">€</text><path d="${fill}" fill="url(#areaGradient)"/><path d="${path('target')}" stroke="var(--goal)" stroke-width="1.4" stroke-dasharray="5 5" fill="none"/><path d="${path('contributed')}" stroke="var(--deposit)" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/><path d="${path('balance')}" stroke="var(--growth)" stroke-width="2.7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(r.months)}" cy="${y(r.balance)}" r="4" fill="var(--growth)" stroke="var(--surface)" stroke-width="2"/>`;
    chartGeometry={left,plotW,maxMonth,width:w};
    $('chartTooltip').hidden=true;
    $('milestones').innerHTML=[.25,.5,1].map(part=>{
      const hit=pts.find(v=>v.balance>=v.target*part*(1-1e-12));
      return `<div class="milestone"><span class="milestone-icon">${part*100}%</span><div><strong>${part*100}% ${esc(tx('targetShare'))}</strong><small>${hit?esc(duration(hit.month,true)):'—'}</small></div></div>`;
    }).join('');
  }
  function renderInsights() {
    const p=effectivePlan,solving=state.mode==='contribution';
    let cards=[];
    if(!solving){
      const boost=p.frequency==='monthly'?100:1200;
      const boosted=E.simulate({...p,contribution:Math.min(1e9,p.contribution+boost)},{collect:false});
      const alone=E.simulate({...p,contribution:0},{collect:false});
      const faster=result.hitMonth!==null&&boosted.hitMonth!==null?result.hitMonth-boosted.hitMonth:null;
      const title=lang==='el'?`Και με ${money(boost)} παραπάνω ${unit(p)};`:`What about ${money(boost)} more ${unit(p)}?`;
      const text=faster>0?(lang==='el'?`Στο ίδιο σενάριο φτάνεις ${duration(faster,true)} νωρίτερα.`:`Under the same assumptions, you arrive ${duration(faster,true)} sooner.`):(boosted.hitMonth!==null?(lang==='el'?`Ο στόχος επιτυγχάνεται σε ${duration(boosted.hitMonth,true)}.`:`The goal is reached in ${duration(boosted.hitMonth,true)}.`):(lang==='el'?`Ο στόχος παραμένει έξω από τα ${p.maxYears} έτη.`:`The goal remains beyond ${p.maxYears} years.`));
      cards.push({icon:'arrow',title,text});
      cards.push({icon:'chart',title:lang==='el'?'Χωρίς άλλες καταβολές;':'With no more contributions?',text:alone.hitMonth!==null?(lang==='el'?`Μόνο το αρχικό κεφάλαιο: ${duration(alone.hitMonth,true)} για τον στόχο.`:`Initial capital alone: ${duration(alone.hitMonth,true)} to goal.`):(lang==='el'?`Το αρχικό κεφάλαιο μόνο του δεν φτάνει εντός ${p.maxYears} ετών.`:`Initial capital alone does not reach the goal within ${p.maxYears} years.`)});
    }else{
      const futureYears=Math.min(100,p.years+5),alt=E.solveContribution({...p,years:futureYears});
      const noReturn=E.solveContribution({...p,returnRate:0});
      cards.push({icon:'arrow',title:lang==='el'?`Με ορίζοντα ${futureYears} χρόνια;`:`With a ${futureYears}-year horizon?`,text:alt.amount!==null?`${money(alt.amount,true)} ${unit(p)}. `+(lang==='el'?'Με τις ίδιες άλλες παραδοχές.':'All other assumptions unchanged.'):'—'});
      cards.push({icon:'chart',title:lang==='el'?'Και με απόδοση 0%;':'What about a 0% return?',text:noReturn.amount!==null?`${money(noReturn.amount,true)} ${unit(p)}. `+(lang==='el'?'Τα επιλεγμένα έξοδα εξακολουθούν να εφαρμόζονται.':'Selected fees still apply.'):'—'});
    }
    $('insights').innerHTML=cards.map(c=>`<div class="insight"><span class="tiny-icon">${icon(c.icon)}</span><div><strong>${esc(c.title)}</strong><p>${esc(c.text)}</p></div></div>`).join('');
  }
  function renderMatrix() {
    const p=state,solving=p.mode==='contribution';
    const rates=[...new Set([0,3,5,7,10,p.returnRate])].sort((a,b)=>a-b);
    let rows=solving?[...new Set([10,15,20,25,30,p.years])].sort((a,b)=>a-b):[...new Set((p.contribution>0?[0,.5,1,1.5,2].map(f=>Math.min(1e9,Math.round(p.contribution*f*100)/100)):(p.frequency==='monthly'?[0,100,250,500,1000]:[0,1200,3000,6000,12000])))];
    const upperLabel=tx(solving?'horizonColumn':'paymentColumn');
    let html=`<caption class="sr-only">${esc(tx('scenarioTitle'))}</caption><thead><tr><th scope="col">${esc(upperLabel)}<br><span class="hint">${esc(solving?tx('yearsUnit'):unit(p))}</span></th>${rates.map(r=>`<th scope="col" class="${r===p.returnRate?'selected-axis':''}">${esc(number(r,2))}%</th>`).join('')}</tr></thead><tbody>`;
    for(const row of rows){
      const label=solving?`${row} ${tx('yearsUnit')}`:money(row,true)+' '+unit(p);
      const selectedRow=solving?row===p.years:Math.abs(row-p.contribution)<.001;
      html+=`<tr><th scope="row" class="${selectedRow?'selected-axis':''}">${esc(label)}</th>`;
      for(const rate of rates){
        const variant={...p,returnRate:rate,...(solving?{years:row}:{contribution:row})};
        const sol=solving?E.solveContribution(variant):null;
        const months=solving?null:E.simulate(variant,{collect:false}).hitMonth;
        const cell=solving?(sol.amount===null?'—':money(sol.amount,true)):(months===null?`>${p.maxYears}`:number(months/12,1));
        const current=selectedRow&&rate===p.returnRate;
        const exact=solving?cell+' '+unit(p):(months===null?`>${p.maxYears} ${tx('yearsUnit')}`:duration(months));
        html+=`<td><button data-row="${row}" data-rate="${rate}" class="${current?'chosen':''}" aria-pressed="${current}" title="${esc(exact)}" aria-label="${esc(label+', '+number(rate,2)+'%, '+exact)}">${esc(cell)}</button></td>`;
      }
      html+='</tr>';
    }
    $('scenarioTable').innerHTML=html+'</tbody>';
    $('scenarioDescription').textContent=solving?(lang==='el'?`Απαραίτητη αρχική καταβολή ${unit(p)}, ανά ορίζοντα και υποθετική απόδοση. Οι υπόλοιπες παραδοχές παραμένουν ίδιες.`:`Required initial contribution ${unit(p)}, by horizon and assumed return. All other assumptions stay unchanged.`):(lang==='el'?'Χρόνια μέχρι τον ίδιο στόχο, με διαφορετικές καταβολές και υποθετικές αποδόσεις. Οι υπόλοιπες παραδοχές παραμένουν ίδιες.':'Years to the same target, with different contributions and assumed returns. All other assumptions stay unchanged.');
    $('tableFoot').textContent=(lang==='el'?'Το πράσινο κελί είναι το τρέχον σενάριο. ':'The green cell is your current scenario. ')+(solving?(lang==='el'?'Οι καταβολές στρογγυλοποιούνται προς τα πάνω στο λεπτό.':'Contributions are rounded up to the next cent.'):(lang==='el'?`«>${p.maxYears}» σημαίνει ότι ο στόχος δεν επιτυγχάνεται εντός του ορίου, όχι ότι είναι αδύνατος. Τα έτη στρογγυλοποιούνται στο 1 δεκαδικό· το κύριο αποτέλεσμα είναι σε μήνες.`:`“>${p.maxYears}” means the goal is not reached within the search limit, not that it is impossible. Years are rounded to one decimal; the main result uses months.`));
  }
  function renderYears() {
    const titles=[tx('year'),tx('ownMoney'),tx('balance'),tx('growth'),tx('goal')];
    $('yearTable').innerHTML=`<thead><tr>${titles.map(t=>`<th scope="col">${esc(t)}</th>`).join('')}</tr></thead><tbody>`+E.annualRows(result).map(v=>`<tr><th scope="row">${v.month===0?esc(tx('initial')):esc(number(v.month/12,2))}</th><td>${esc(money(v.contributed))}</td><td>${esc(money(v.balance))}</td><td class="${v.growth<-.005?'negative':''}">${esc(money(v.growth))}</td><td>${esc(money(v.target))}</td></tr>`).join('')+'</tbody>';
  }
  function renderSaved() {
    $('savedSection').hidden=saved.length===0;
    $('savedGrid').innerHTML=saved.map((s,i)=>{
      let c;try{c=calculate(s.plan,false);}catch(_){return '';}
      const p=c.p,r=c.r;
      const value=p.mode==='contribution'?money(p.contribution,true):r.hitMonth!==null?duration(r.hitMonth,true):`>${p.maxYears} ${tx('yearsSmall')}`;
      return `<article class="saved-card"><div class="saved-head"><span>${esc(tx('scenario'))} ${i+1}</span><button data-remove="${s.id}" aria-label="${esc(tx('delete'))} ${i+1}">×</button></div><strong>${esc(value)}</strong><p>${esc(money(p.start))} → ${esc(money(p.target))}<br>${esc(money(p.contribution,true))} ${esc(unit(p))} · ${esc(number(p.returnRate,2))}%<br>${esc(lang==='el'?`Έξοδα ${number(p.fee,2)}% · αύξηση ${number(p.increase,2)}%`:`Fees ${number(p.fee,2)}% · increase ${number(p.increase,2)}%`)}${p.realTarget?`<br>${esc(lang==='el'?`Σημερινά χρήματα · πληθωρισμός ${number(p.inflation,2)}%`:`Today's money · inflation ${number(p.inflation,2)}%`)}`:''}</p><button class="button small" data-load="${s.id}">${esc(tx('load'))} ${icon('arrow')}</button></article>`;
    }).join('');
  }
  function scenarioLink() {
    const params=new URLSearchParams({v:'1',lang});
    for(const k of Object.keys(E.DEFAULTS))params.set(k,String(state[k]));
    const base=window.WGP_STANDALONE||location.protocol==='file:'?PUBLIC_URL:location.origin+location.pathname;
    // URL fragments are not sent in HTTP requests. Anyone with the link can
    // still read the amounts; this is sharing, not encryption.
    return base.split('#')[0]+'#'+params.toString();
  }
  function restoreLink() {
    if(!location.hash||!location.hash.includes('v='))return false;
    try{
      const q=new URLSearchParams(location.hash.slice(1));
      if(q.get('v')!=='1')throw new Error('Version');
      const p={...E.DEFAULTS};
      for(const k of Object.keys(E.DEFAULTS))if(q.has(k)){
        if(numericKeys.includes(k)){if(q.get(k).trim()==='')throw new Error(k);p[k]=Number(q.get(k));}
        else if(k==='realTarget'){if(!['true','false'].includes(q.get(k)))throw new Error(k);p[k]=q.get(k)==='true';}
        else p[k]=q.get(k);
      }
      state=E.validate(p);if(['el','en'].includes(q.get('lang')))lang=q.get('lang');
      if(state.realTarget||state.fee||state.increase)$('advanced').open=true;
      return true;
    }catch(_){state={...E.DEFAULTS};setTimeout(()=>toast(tx('sharedInvalid')),200);return false;}
  }
  function showDialog(title,body){$('dialogTitle').textContent=title;$('dialogBody').innerHTML=body;if(!$('infoDialog').open)$('infoDialog').showModal();}
  function showShare() {
    if(!isValid)return;
    const link=scenarioLink();
    showDialog(tx('shareTitle'),`<p>${esc(tx('shareText'))}</p><label for="shareUrl">${esc(tx('shareUrl'))}</label><input id="shareUrl" readonly value="${esc(link)}"><div class="share-options"><button class="button primary" id="copyShare">${icon('share')}${esc(tx('copy'))}</button>${navigator.share?`<button class="button" id="nativeShare">${esc(tx('nativeShare'))}</button>`:''}</div><small>${esc(tx('sharePrivacy'))}</small>${location.protocol==='file:'||window.WGP_STANDALONE?`<p class="notice">${esc(tx('localShare'))}</p>`:''}`);
    $('copyShare').onclick=async()=>{
      try {if(!navigator.clipboard)throw new Error('clipboard');await navigator.clipboard.writeText(link);toast(tx('copied'));}
      catch(_){$('shareUrl').focus();$('shareUrl').select();try{if(document.execCommand('copy'))toast(tx('copied'));else toast(tx('copyManual'));}catch(_){toast(tx('copyManual'));}}
    };
    $('shareUrl').onclick=()=>{$('shareUrl').select();};
    if($('nativeShare'))$('nativeShare').onclick=async()=>{try{await navigator.share({title:'Wealth Goal Planner',text:lang==='el'?'Δες το υποθετικό πλάνο μου.':'Explore my hypothetical plan.',url:link});}catch(err){if(err.name!=='AbortError')toast(tx('copyManual'));}};
  }
  function toggleSupport(force){const open=force===undefined?card.hidden:force;card.hidden=!open;if(open){card.scrollTop=0;card.querySelector('[role=status]').textContent='';}$('coffeeBtn').setAttribute('aria-expanded',String(open));}
  for (const choice of card.querySelectorAll('[data-support]')) {
    choice.addEventListener('click', () => {
      for (const option of card.querySelectorAll('[data-support]')) {
        option.setAttribute('aria-pressed', String(option === choice));
      }
      for (const pane of card.querySelectorAll('[data-method]')) {
        pane.hidden = pane.dataset.method !== choice.dataset.support;
      }
      card.querySelector('[role=status]').textContent = '';
      card.scrollTop = 0;
    });
  }
  for (const button of card.querySelectorAll('[data-address]')) {
    button.addEventListener('click', async () => {
      const field = document.getElementById(button.dataset.address);
      const status = card.querySelector('[role=status]');
      const greek = document.documentElement.lang.startsWith('el');
      try {
        await navigator.clipboard.writeText(field.textContent);
        status.textContent = greek ? 'Η διεύθυνση αντιγράφηκε.' : 'Address copied.';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(field);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = greek ? 'Επίλεξε Αντιγραφή για το επιλεγμένο κείμενο.' : 'Copy the selected address.';
      }
      if (button.getClientRects().length) card.scrollTop = card.scrollHeight;
    });
  }
  function showHelp(){
    const body=lang==='el'?`
      <h3>01 · Πότε φτάνω στον στόχο;</h3><p>Βάλε στόχο, αρχικό κεφάλαιο, τακτική καταβολή και μια υποθετική ετήσια απόδοση. Τα αποτελέσματα αλλάζουν αμέσως. Η πράσινη κάρτα δείχνει τον πρώτο μήνα που το χαρτοφυλάκιο φτάνει ή ξεπερνά τον στόχο.</p>
      <h3>02 · Πόσα χρειάζεται να βάζω;</h3><p>Διάλεξε σε πόσα χρόνια θέλεις να φτάσεις τον στόχο. Υπολογίζουμε την αρχική μηνιαία ή ετήσια καταβολή που χρειάζεται στο ίδιο μαθηματικό μοντέλο.</p>
      <h3>Τι σημαίνουν τα αποτελέσματα;</h3><p><strong>Δικά σου χρήματα:</strong> το αρχικό κεφάλαιο και όλες οι πρόσθετες καταβολές. <strong>Κέρδος / ζημιά:</strong> η διαφορά ανάμεσα στο τελικό ποσό και στα δικά σου χρήματα, μετά τα επιλεγμένα έξοδα αλλά πριν από φόρους.</p>
      <h3>Δοκίμασε, σύγκρινε, μοιράσου.</h3><p>Πάτησε ένα κελί στον πίνακα για άλλο σενάριο. Αποθήκευσε έως 4 σενάρια στον browser. Το κουμπί κοινοποίησης δημιουργεί σύνδεσμο με τις παραδοχές σου — όποιος τον λάβει μπορεί να δει τα ποσά.</p>
      <h3>Παράδειγμα, όχι επενδυτική σύσταση</h3><p>Τα αρχικά ποσά και το 7% είναι επεξεργάσιμα παραδείγματα. Δεν είναι πρόβλεψη, προτεινόμενο προϊόν ή ασφαλές επίπεδο απόδοσης. Στην πραγματικότητα η σειρά των κερδών και ζημιών επηρεάζει το αποτέλεσμα, ειδικά όταν προσθέτεις χρήματα.</p>`:`
      <h3>01 · When will I reach my goal?</h3><p>Enter a target, starting capital, regular contribution and hypothetical annual return. Results update instantly. The green card shows the first month in which the portfolio meets or exceeds your target.</p>
      <h3>02 · How much should I put in?</h3><p>Choose your time horizon. We calculate the initial monthly or annual contribution needed under the same mathematical model.</p>
      <h3>What do the results mean?</h3><p><strong>Your own money:</strong> the initial capital plus all contributions. <strong>Gain / loss:</strong> final balance minus your own money, after selected fees but before tax.</p>
      <h3>Try, compare, share.</h3><p>Tap a table cell to try another scenario. Save up to 4 scenarios in your browser. Sharing creates a link containing your assumptions — anyone with it can see your amounts.</p>
      <h3>An example, not investment advice</h3><p>Default amounts and the 7% return are editable illustrations. They are not forecasts, recommended products or safe return levels. In real markets the order of gains and losses affects results, especially when adding money.</p>`;
    showDialog(tx('how'),body);
  }
  function showMethod(){
    const body=lang==='el'?`
      <h3>Απόδοση και ανατοκισμός</h3><p>Η απόδοση είναι <strong>σταθερή υποθετική αποτελεσματική ετήσια απόδοση</strong>, με επανεπένδυση. Ο μηνιαίος συντελεστής είναι <code>[(1 + r) × (1 − f)]^(1/12)</code>, όπου <code>r</code> η ετήσια απόδοση και <code>f</code> τα ετήσια έξοδα, σε δεκαδική μορφή. Δεν χρησιμοποιείται απλά <code>r/12</code>. Τα έξοδα μοντελοποιούνται ως ετήσια αναλογική επιβάρυνση του κεφαλαίου, κατανεμημένη μηνιαία.</p>
      <h3>Πότε μπαίνουν τα χρήματα;</h3><p>Οι μηνιαίες καταβολές μπαίνουν στο τέλος κάθε μήνα, οι ετήσιες στο τέλος κάθε 12μήνου. Άρα η αλλαγή συχνότητας μπορεί να αλλάξει το αποτέλεσμα, ακόμη και με το ίδιο συνολικό ετήσιο ποσό. Η ετήσια αύξηση της καταβολής ξεκινά στο δεύτερο έτος. Δεν υπάρχουν αναλήψεις ή φόροι στο μοντέλο.</p>
      <h3>Χρόνια και ακρίβεια</h3><p>Το «πότε» υπολογίζεται ανά μήνα, μέχρι το επιλεγμένο όριο, έως 100 χρόνια. Ο στόχος μπορεί να ξεπεραστεί στον τελευταίο μήνα. Ο αντίστροφος υπολογισμός αφορά την <strong>αξία στο τέλος του επιλεγμένου ορίζοντα</strong> και στρογγυλοποιεί την καταβολή προς τα πάνω στο λεπτό. Οι προβολές είναι μαθηματικοί υπολογισμοί, όχι πιθανότητες ή διαστήματα εμπιστοσύνης.</p>
      <h3>Πληθωρισμός</h3><p>Με «Στόχος σε σημερινά χρήματα», ο μελλοντικός ονομαστικός στόχος γίνεται <code>στόχος × (1 + πληθωρισμός)^έτη</code>. Το γράφημα, τα κέρδη και οι καταβολές παραμένουν ονομαστικά. Η κάρτα τελικού ποσού δείχνει επιπλέον την ισοδύναμη σημερινή αγοραστική δύναμη. Χωρίς αυτή την επιλογή ο στόχος είναι ένα σταθερό ονομαστικό ποσό και το πεδίο πληθωρισμού δεν τον αλλάζει.</p>
      <h3>Τι δεν περιλαμβάνεται</h3><p>Διακυμάνσεις αγοράς, σειρά αποδόσεων, φόροι, συναλλαγματικές ισοτιμίες, προσωπική ανοχή κινδύνου ή συγκεκριμένες επενδύσεις. Δεν εκτιμάται η πιθανότητα επίτευξης. Η σταθερή απόδοση δεν αναπαριστά τη διαδρομή της πραγματικής αγοράς.</p>
      <h3>Απόρρητο</h3><p>Δεν χρησιμοποιούνται analytics, διαφημίσεις, λογαριασμοί ή backend υπολογισμών. Η γλώσσα, το θέμα και τα σενάρια που αποθηκεύεις μένουν στον browser. Δεν μεταφέρονται άλλες αποθηκεύσεις από τις υπόλοιπες σελίδες του inbacklog. Ο πάροχος φιλοξενίας μπορεί να κρατά τα συνήθη αρχεία πρόσβασης. Τα κοινόχρηστα σενάρια αποθηκεύονται μετά το <code>#</code> στον σύνδεσμο· δεν αποστέλλονται ως μέρος του HTTP αιτήματος, αλλά είναι ορατά σε όποιον έχει τον σύνδεσμο. Το Buy Me a Coffee ανοίγει εξωτερική υπηρεσία μόνο μετά από δικό σου πάτημα.</p>
      <h3>Για ανεξάρτητη ενημέρωση</h3><p><a href="https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator" target="_blank" rel="noopener noreferrer">Υπολογιστής ανατοκισμού της Investor.gov ↗</a>. Η υλοποίηση και οι παραδοχές αυτού του app είναι ανεξάρτητες.</p>`:`
      <h3>Returns and compounding</h3><p>Returns are <strong>constant hypothetical effective annual returns</strong>, with reinvestment. The monthly growth factor is <code>[(1 + r) × (1 − f)]^(1/12)</code>, with annual return <code>r</code> and annual fee <code>f</code> expressed as decimals, not simply <code>r/12</code>. Fees are modelled as an annual proportional drag on assets, spread monthly.</p>
      <h3>When is money added?</h3><p>Monthly payments are added at each month-end; annual payments at the end of each 12-month period. Changing frequency can change the outcome even with the same annual total. Contribution increases start in year two. No withdrawals or taxes are modelled.</p>
      <h3>Time and precision</h3><p>Time to goal is checked monthly up to the selected limit, at most 100 years. The final month can overshoot the target. The inverse calculation targets the <strong>balance at the end of the selected horizon</strong> and rounds payments up to cents. Projections are mathematical scenarios, not probabilities or confidence intervals.</p>
      <h3>Inflation</h3><p>With “Goal in today’s money”, the future nominal target is <code>target × (1 + inflation)^years</code>. The chart, contributions and gains remain nominal. The final-balance card also shows equivalent purchasing power today. Without this option the target is a fixed nominal amount and the inflation field does not change it.</p>
      <h3>What is not included?</h3><p>Market volatility, sequence of returns, taxes, exchange rates, individual risk tolerance or specific investments. The chance of success is not estimated. A constant return does not represent a real market path.</p>
      <h3>Privacy</h3><p>No analytics, advertising, accounts or calculation backend. Language, theme and explicitly saved scenarios stay in your browser. Other inbacklog apps’ data is not accessed. Hosting providers may keep normal access logs. Shared assumptions are placed after <code>#</code> in the URL, so they are not part of the HTTP request, but anyone with the link can read them. Buy Me a Coffee opens an external service only after you click.</p>
      <h3>Independent information</h3><p><a href="https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator" target="_blank" rel="noopener noreferrer">Investor.gov compound-interest calculator ↗</a>. This app’s implementation and assumptions are independent.</p>`;
    showDialog(tx('method'),body);
  }
  async function showInstall(){
    if(deferredInstall){try{await deferredInstall.prompt();await deferredInstall.userChoice;}catch(_){}deferredInstall=null;return;}
    const installed=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;
    showDialog(tx('installTitle'),`${installed?`<p>${esc(tx('installed'))}</p>`:''}${location.protocol==='file:'||window.WGP_STANDALONE?`<p class="notice">${esc(tx('installLocal'))}</p>`:''}<p>${tx('installAndroid')}</p><p>${tx('installIOS')}</p><p>${esc(tx('installOffline'))}</p>`);
  }
  function exportCSV(){
    if(!isValid||!result)return;
    const p=effectivePlan;
    const delimiter=lang==='el'?';':',';
    const quote=v=>'"'+String(v).replace(/"/g,'""')+'"';
    const decimal=v=>lang==='el'?Number(v.toFixed(2)).toString().replace('.',','):Number(v.toFixed(2)).toString();
    const rows=[['Wealth Goal Planner','v1.1.0'],[lang==='el'?'Υποθετικό σενάριο — όχι πρόβλεψη':'Hypothetical scenario — not a forecast'],
      [tx('target'),decimal(p.target)],[tx('start'),decimal(p.start)],[tx('contribution'),decimal(p.contribution),unit(p)],[tx('returnRate'),decimal(p.returnRate)+'%'],
      [tx('fee'),decimal(p.fee)+'%'],[tx('realTarget'),String(p.realTarget)],[tx('inflation'),decimal(p.inflation)+'%'],[tx('increase'),decimal(p.increase)+'%'],
      [tx('horizonColumn'),decimal(result.months/12),tx('yearsUnit')],[],[tx('year'),tx('ownMoney'),tx('balance'),tx('growth'),tx('goal')]];
    E.annualRows(result).forEach(v=>rows.push([v.month/12,v.contributed,v.balance,v.growth,v.target].map(decimal)));
    const blob=new Blob(['\ufeff'+rows.map(r=>r.map(quote).join(delimiter)).join('\r\n')],{type:'text/csv;charset=utf-8;'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='wealth-goal-plan.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast(tx('exportDone'));
  }
  function updateConnection(){const offline=!navigator.onLine;$('connection').hidden=!offline;$('connection').textContent=tx('offline');}

  document.querySelector('.brand').addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});});
  $('planForm').addEventListener('submit',e=>e.preventDefault());
  $('planForm').addEventListener('input',e=>{
    if(['contributionRange','returnRange','yearsRange'].includes(e.target.id)){
      const key={contributionRange:'contribution',returnRange:'returnRate',yearsRange:'years'}[e.target.id];$(key).value=e.target.value;
    }
    clearTimeout(updateTimer);updateTimer=setTimeout(update,60);
  });
  $$('[data-mode]').forEach(b=>b.addEventListener('click',()=>{state.mode=b.dataset.mode;loadForm();update();}));
  $$('[data-frequency]').forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.frequency===state.frequency)return;
    const current=fromForm();if(current)state=current;
    const converted=Math.round((b.dataset.frequency==='yearly'?state.contribution*12:state.contribution/12)*100)/100;
    if(converted>1e9)return toast(tx('tooLarge'));
    state.contribution=converted;state.frequency=b.dataset.frequency;loadForm();update();
  }));
  $$('[data-set]').forEach(b=>b.addEventListener('click',()=>{$(b.dataset.set).value=b.dataset.value;update();}));
  $('resetBtn').onclick=()=>{state={...E.DEFAULTS};$('advanced').open=false;loadForm();update();if(location.hash)try{history.replaceState(null,'',location.pathname+location.search);}catch(_){}toast(tx('resetToast'));};
  $('elBtn').onclick=()=>changeLanguage('el');$('enBtn').onclick=()=>changeLanguage('en');
  function changeLanguage(v){clearTimeout(toastTimer);$('toast').hidden=true;lang=v;writeStorage(PREF_KEY,{lang,theme});translate();loadForm();update();}
  $('themeBtn').onclick=()=>{theme=theme==='light'?'dark':'light';writeStorage(PREF_KEY,{lang,theme});applyTheme();drawChart();};
  $('scenarioTable').onclick=e=>{const b=e.target.closest('button[data-row]');if(!b||!isValid)return;state.returnRate=Number(b.dataset.rate);if(state.mode==='time')state.contribution=Number(b.dataset.row);else state.years=Number(b.dataset.row);loadForm();update();toast(tx('appliedToast'));};
  $('saveBtn').onclick=()=>{if(!isValid)return;if(saved.some(s=>JSON.stringify(E.validate(s.plan))===JSON.stringify(E.validate(state))))return toast(tx('duplicateToast'));if(saved.length>=4)return toast(tx('saveFull'));const next=[...saved,{id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7),plan:{...state}}];if(!writeStorage(SAVE_KEY,next))return toast(tx('storageError'));saved=next;renderSaved();toast(tx('savedToast'));};
  $('savedGrid').onclick=e=>{const load=e.target.closest('[data-load]'),remove=e.target.closest('[data-remove]');if(load){const s=saved.find(v=>v.id===load.dataset.load);if(!s)return;state=E.validate(s.plan);$('advanced').open=state.realTarget||!!state.fee||!!state.increase;loadForm();update();$('planner').scrollIntoView({behavior:'smooth'});}if(remove){const next=saved.filter(v=>v.id!==remove.dataset.remove);if(!writeStorage(SAVE_KEY,next))return toast(tx('storageError'));saved=next;renderSaved();}};
  $('clearSavedBtn').onclick=()=>{if(!writeStorage(SAVE_KEY,[]))return toast(tx('storageError'));saved=[];renderSaved();};
  $('shareBtn').onclick=showShare;$('coffeeBtn').onclick=()=>toggleSupport();$('supportClose').onclick=()=>toggleSupport(false);$('helpBtn').onclick=showHelp;$('methodBtn').onclick=showMethod;$('installBtn').onclick=showInstall;$('exportBtn').onclick=exportCSV;
  $('closeDialog').onclick=()=>$('infoDialog').close();
  $('infoDialog').addEventListener('click',e=>{const box=$('infoDialog').getBoundingClientRect();if(e.target===$('infoDialog')&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))$('infoDialog').close();});
  document.addEventListener('click',e=>{const card=$('supportCard'),fab=$('coffeeBtn');if(card.hidden)return;if(card.contains(e.target)||fab.contains(e.target))return;toggleSupport(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleSupport(false);});
  $('mobileResult').onclick=()=>{(isValid?$('results'):$('inputError')).scrollIntoView({behavior:'smooth',block:'start'});};
  $('chart').addEventListener('pointermove',e=>{
    if(!isValid||!chartGeometry||!result.points.length)return;
    const rect=$('chart').getBoundingClientRect(),px=e.clientX-rect.left;
    const idx=Math.round(Math.max(0,Math.min(1,(px-chartGeometry.left)/chartGeometry.plotW))*result.months);
    const point=result.points[idx]||result.points.at(-1),tip=$('chartTooltip');
    tip.innerHTML=`${esc(duration(point.month,true))}<strong>${esc(money(point.balance))}</strong>${esc(tx('ownMoney'))}: ${esc(money(point.contributed))}`;
    tip.hidden=false;tip.style.left=Math.max(0,Math.min(px+8,rect.width-190))+'px';tip.style.top='10px';
  });
  $('chart').addEventListener('pointerleave',()=>$('chartTooltip').hidden=true);
  window.addEventListener('online',updateConnection);window.addEventListener('offline',updateConnection);
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;});
  window.addEventListener('appinstalled',()=>{deferredInstall=null;});
  window.addEventListener('hashchange',()=>{restoreLink();translate();loadForm();update();});
  if('ResizeObserver'in window)new ResizeObserver(()=>drawChart()).observe($('chartWrap'));else window.addEventListener('resize',drawChart);
  restoreLink();translate();loadForm();update();
  // Only this app's directory is controlled. Other inbacklog Pages apps are untouched.
  if(!window.WGP_STANDALONE&&'serviceWorker'in navigator&&['https:','http:'].includes(location.protocol)){
    window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{/* Calculations do not depend on offline support. */});});
  }
})();
