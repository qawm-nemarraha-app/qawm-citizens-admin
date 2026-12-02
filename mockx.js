// Extra sample data for W08-W22 (community screens). Mock mode only. Tables marked ASSUMED are not in the partner schema map.
(function(){const D=d=>new Date(Date.now()-d*864e5).toISOString();const A=(m,d,h)=>new Date(2026,m-1,d,h||9,0).toISOString();

const U={ah:'u-ahmed',mn:'u-mona',mo:'u-mohamed',hs:'u-hasan',ho:'u-hoda',ka:'u-karim',is:'11111111-0000-0000-0000-000000000002'};
const prof=[['ah','أحمد السيد'],['mn','منى إبراهيم'],['mo','محمد عبد الرحمن'],['hs','حسن عطية'],['ho','هدى فؤاد'],['ka','كريم صلاح']].map(x=>({id:U[x[0]],full_name:x[1],phone:'01000000'+(100+x[0].charCodeAt(0)),role:'citizen',role_label:'(تجريبي)',village_id:'v1',is_active:true}));
window.MOCK_EXTRA_PROFILES=prof;
let n=0;const id=p=>p+(++n);
const reps=(k,f)=>[...Array(k)].map((_,i)=>f(i));
const E={
 initiatives:[
  {id:'in1',village_id:'v1',title:'يوم تشجير الترعة',kind:'initiative',category:'بيئة',description:'هنزرع 120 شجرة على جانبي الترعة.',place:'ترعة العزبة الشرقية',starts_at:A(12,5,9),ends_at:A(12,5,13),capacity:60,cancel_deadline_hours:24,registration_open:true,waitlist_enabled:true,status:'open'},
  {id:'in2',village_id:'v1',title:'حملة نظافة الشارع',kind:'campaign',category:'نظافة',description:'',place:'الشارع الرئيسي',starts_at:A(12,12,9),capacity:40,cancel_deadline_hours:24,registration_open:false,waitlist_enabled:true,status:'closed'},
  {id:'in3',village_id:'v1',title:'دوري الشباب',kind:'initiative',category:'رياضة',description:'',place:'ملعب القرية',starts_at:A(12,18,16),capacity:80,cancel_deadline_hours:24,registration_open:true,waitlist_enabled:false,status:'open'},
  {id:'in4',village_id:'v1',title:'تطهير الترعة الفرعية',kind:'initiative',category:'بيئة',description:'',place:'الترعة الفرعية',starts_at:A(11,20,8),capacity:60,cancel_deadline_hours:24,registration_open:false,waitlist_enabled:false,status:'ended'}],
 initiative_registrations:[].concat(...[['in1',29],['in2',40],['in3',18],['in4',55]].map(x=>reps(x[1],i=>({id:id('ir'),initiative_id:x[0],user_id:'u-fill-'+i,show_name:true,waitlisted:false,created_at:D(i%20),_nolist:true})))),
 projects:[
  {id:'pr1',village_id:'v1',idea_id:'i37',title:'تطوير فناء المدرسة',category:'تعليم',description:'',budget:0,spent:0,progress:65,status:'active',published:true,financial_report_status:'draft',before_text:'أرضية ترابية غير مستوية',after_text:'مرصوفة مع تصريف',before_after_status:'pending'},
  {id:'pr2',village_id:'v1',title:'إنارة شارع المدرسة',category:'مرافق',progress:100,status:'done',published:true,financial_report_status:'approved'},
  {id:'pr3',village_id:'v1',title:'ملعب للأطفال',category:'شباب',progress:0,status:'proposed',published:false,financial_report_status:null}],
 project_stages:[
  {id:'ps1',project_id:'pr1',name:'تجهيز الموقع',stage_date:A(11,10),status:'done',sort_order:1},{id:'ps2',project_id:'pr1',name:'تركيب الأرضية',stage_date:A(11,24),status:'done',sort_order:2},{id:'ps3',project_id:'pr1',name:'الأسوار والإنارة',stage_date:A(12,15),status:'in_progress',sort_order:3}],
 vol_teams:[{id:'tm1',name:'فريق الشباب',leader_name:'أحمد السيد'},{id:'tm2',name:'لجنة البيئة',leader_name:'م. إسلام فتحي'},{id:'tm3',name:'فريق الصحة',leader_name:'د. هالة'}],
 vol_members:[{id:'vm1',team_id:'tm1',user_id:U.ah,joined_at:D(90)},{id:'vm2',team_id:'tm2',user_id:U.mn,joined_at:D(80)},{id:'vm3',team_id:'tm1',user_id:U.mo,joined_at:D(40)},{id:'vm4',team_id:'tm1',user_id:U.hs,joined_at:D(30),_nolist:true}]
  .concat(reps(39,i=>({id:id('vmf'),team_id:'tm1',user_id:'u-f1-'+i,joined_at:D(20),_nolist:true})),reps(27,i=>({id:id('vmg'),team_id:'tm2',user_id:'u-f2-'+i,joined_at:D(20),_nolist:true})),reps(15,i=>({id:id('vmh'),team_id:'tm3',user_id:'u-f3-'+i,joined_at:D(20),_nolist:true}))),
 volunteer_tasks:[
  {id:'t1',title:'تنظيف الشارع الرئيسي',team_id:'tm1',starts_at:A(12,12,8),ends_at:A(12,12,11),capacity:20,status:'open'},
  {id:'t2',title:'توزيع الشتلات',team_id:'tm2',starts_at:A(12,6,9),ends_at:A(12,6,11),capacity:10,status:'open'},
  {id:'t3',title:'مساعدة كبار السن',team_id:'tm3',starts_at:A(12,10,10),ends_at:A(12,10,14),capacity:20,status:'full'}],
 volunteer_hours:[
  {id:'h1',user_id:U.ah,task_id:'t1',hours:3,proposed_by:'أحمد (قائد)',status:'pending',created_at:D(1)},
  {id:'h2',user_id:U.mn,task_id:'t2',hours:2,proposed_by:'م. إسلام',status:'pending',created_at:D(3)},
  {id:'h3',user_id:U.hs,task_id:'t1',hours:3,proposed_by:'أحمد (قائد)',status:'approved',created_at:D(2),approved_at:D(1)},
  // filler approved hours so team/member totals equal the PDF numbers
  {id:'hf1',user_id:U.ah,task_id:'t1',hours:41,status:'approved',approved_at:D(5),created_at:D(8),_nolist:true},
  {id:'hf2',user_id:U.mn,task_id:'t2',hours:34,status:'approved',approved_at:D(5),created_at:D(3),_nolist:true},
  {id:'hf3',user_id:U.mo,task_id:'t1',hours:18,status:'approved',approved_at:D(0.2),created_at:D(0.2),_nolist:true},
  {id:'hf4',user_id:'u-f1-0',task_id:'t1',hours:310-41-18-3,status:'approved',approved_at:D(3),created_at:D(3),_nolist:true},
  {id:'hf5',user_id:'u-f2-0',task_id:'t2',hours:190-34,status:'approved',approved_at:D(3),created_at:D(3),_nolist:true},
  {id:'hf6',user_id:'u-f3-0',task_id:'t3',hours:96,status:'approved',approved_at:D(3),created_at:D(3),_nolist:true}],
 vol_attendance:[
  {id:'va1',task_id:'t1',user_id:U.ah,qr_token:'qr-1',checked_in_at:new Date(2026,11,12,8,4).toISOString(),verified_by:'م. إسلام'},
  {id:'va2',task_id:'t1',user_id:U.mn,qr_token:'qr-2',checked_in_at:null},
  {id:'va3',task_id:'t2',user_id:U.hs,qr_token:'qr-3',checked_in_at:null}]
  .concat(reps(9,i=>({id:id('vaf'),task_id:'t1',user_id:'u-f1-'+i,qr_token:'qr-f1-'+i,checked_in_at:null,_nolist:true})),reps(5,i=>({id:id('vag'),task_id:'t2',user_id:'u-f2-'+i,qr_token:'qr-f2-'+i,checked_in_at:null,_nolist:true})),reps(20,i=>({id:id('vah'),task_id:'t3',user_id:'u-f3-'+(i%15),qr_token:'qr-f3-'+i,checked_in_at:null,_nolist:true}))),
 badge_defs:[{id:'bd1',badge:'start',name:'البداية',condition:'أول مهمة'},{id:'bd2',badge:'active',name:'متطوع نشيط',condition:'5 مهام'},{id:'bd3',badge:'silver',name:'متطوع فضي',condition:'25 ساعة'}],
 vol_badges:[].concat(
  reps(1,()=>({id:id('vb'),user_id:U.ah,badge:'start',awarded_at:D(60),awarded_by:null})),
  [[U.ah,3],[U.mn,3],[U.mo,3]].flatMap(x=>reps(x[1],i=>({id:id('vb'),user_id:x[0],badge:'extra'+i,awarded_at:D(20),awarded_by:null,_nolist:true}))),
  reps(86-1,i=>({id:id('vb'),user_id:'u-f4-'+i,badge:'start',awarded_at:D(30),awarded_by:null,_nolist:true})),
  reps(41,i=>({id:id('vb'),user_id:'u-f5-'+i,badge:'active',awarded_at:D(30),awarded_by:null,_nolist:true})),
  reps(19,i=>({id:id('vb'),user_id:'u-f6-'+i,badge:'silver',awarded_at:D(30),awarded_by:null,_nolist:true}))),
 blood_campaigns:[
  {id:'bc1',village_id:'v1',title:'حملة الوحدة الصحية',org:'بنك دم بليبس',campaign_date:A(12,11,9),capacity:80,reg_open:true,status:'open'},
  {id:'bc2',village_id:'v1',title:'حملة الشتاء',org:'بنك دم بليبس',campaign_date:A(12,26,9),capacity:80,reg_open:false,status:'draft'}],
 blood_registrations:[
  {id:'br1',campaign_id:'bc1',name:'محمد ع.',blood_type:'O+',phone:'0100 ••• 4567',contact_pref:'واتساب',confirmed:true},
  {id:'br2',campaign_id:'bc1',name:'هدى ف.',blood_type:'A+',phone:'0111 ••• 8821',contact_pref:'اتصال',confirmed:true},
  {id:'br3',campaign_id:'bc1',name:'كريم ص.',blood_type:null,phone:'0122 ••• 3390',contact_pref:'واتساب',confirmed:false}],
 ideas:[
  {id:'i37',village_id:'v1',user_id:U.mo,title:'ملعب صغير للأطفال',body:'المساحة الفاضية جنب سور المدرسة تنفع تتحول لملعب بسيط للأطفال.',category:'شباب',status:'studying',admin_reply:'اللجنة بتدرس المساحة مع إدارة المدرسة...',created_at:A(11,20)},
  {id:'i38',village_id:'v1',user_id:U.ho,title:'مكتبة عامة',body:'',category:'تعليم',status:'published',created_at:A(11,22)},
  {id:'i39',village_id:'v1',user_id:U.ka,title:'حديقة صغيرة',body:'',category:'بيئة',status:'new',created_at:D(0)}],
 idea_votes:[].concat(reps(142,i=>({idea_id:'i37',user_id:'u-v-'+i,_nolist:true})),reps(97,i=>({idea_id:'i38',user_id:'u-v-'+i,_nolist:true}))),
 idea_history:[
  {id:'ih1',idea_id:'i37',status:'published',note:null,changed_by:'11111111-0000-0000-0000-000000000001',created_at:A(11,22)},
  {id:'ih2',idea_id:'i37',status:'studying',note:'بدأت الدراسة',changed_by:'11111111-0000-0000-0000-000000000001',created_at:A(11,27)}],
 idea_comments:[
  {id:'c1',idea_id:'i37',user_id:U.ka,author_name:'كريم ص.',body:'تعليق مخالف...',hidden:false},
  {id:'c2',idea_id:'i38',user_id:U.ho,author_name:'هدى ف.',body:'دعاية...',hidden:false}],
 idea_comment_reports:[].concat(reps(3,i=>({id:id('cr'),comment_id:'c1',user_id:'u-r-'+i,created_at:D(1),reason:'إساءة'})),reps(2,i=>({id:id('cr'),comment_id:'c2',user_id:'u-r-'+i,created_at:D(1),reason:'دعاية'})))
};
window.MOCK_EXTRA=E;})();
