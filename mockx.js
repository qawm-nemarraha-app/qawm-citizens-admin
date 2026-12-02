// Extra sample data for W08-W22 (community screens). Mock mode only. Tables marked ASSUMED are not in the partner schema map.
(function(){const D=d=>new Date(Date.now()-d*864e5).toISOString();const A=(m,d,h)=>new Date(2026,m-1,d,h||9,0).toISOString();
window.MOCK_EXTRA={
 initiatives:[
  {id:'in1',village_id:'v1',title:'يوم تشجير الترعة',kind:'initiative',category:'بيئة',description:'هنزرع 120 شجرة على جانبي الترعة.',place:'ترعة العزبة الشرقية',starts_at:A(12,5,9),ends_at:A(12,5,13),capacity:60,registered:29,cancel_deadline_hours:24,registration_open:true,waitlist_enabled:true,status:'open'},
  {id:'in2',village_id:'v1',title:'حملة نظافة الشارع',kind:'campaign',category:'نظافة',description:'',place:'الشارع الرئيسي',starts_at:A(12,12,9),capacity:40,registered:40,cancel_deadline_hours:24,registration_open:false,waitlist_enabled:true,status:'closed'},
  {id:'in3',village_id:'v1',title:'دوري الشباب',kind:'initiative',category:'رياضة',description:'',place:'ملعب القرية',starts_at:A(12,18,16),capacity:80,registered:18,cancel_deadline_hours:24,registration_open:true,waitlist_enabled:false,status:'open'},
  {id:'in4',village_id:'v1',title:'تطهير الترعة الفرعية',kind:'initiative',category:'بيئة',description:'',place:'الترعة الفرعية',starts_at:A(11,20,8),capacity:60,registered:55,cancel_deadline_hours:24,registration_open:false,waitlist_enabled:false,status:'ended'}],
 projects:[
  {id:'pr1',village_id:'v1',idea_id:'i37',title:'تطوير فناء المدرسة',category:'تعليم',description:'',budget:0,spent:0,progress:65,status:'active',published:true,financial_report_status:'draft',before_text:'أرضية ترابية غير مستوية',after_text:'مرصوفة مع تصريف',before_after_status:'pending'},
  {id:'pr2',village_id:'v1',title:'إنارة شارع المدرسة',category:'مرافق',progress:100,status:'done',published:true,financial_report_status:'approved'},
  {id:'pr3',village_id:'v1',title:'ملعب للأطفال',category:'شباب',progress:0,status:'proposed',published:false,financial_report_status:null}],
 project_stages:[ // ASSUMED table
  {id:'ps1',project_id:'pr1',title:'تجهيز الموقع',due:A(11,10),status:'done',sort:1},{id:'ps2',project_id:'pr1',title:'تركيب الأرضية',due:A(11,24),status:'done',sort:2},{id:'ps3',project_id:'pr1',title:'الأسوار والإنارة',due:A(12,15),status:'active',sort:3}],
 vol_teams:[ // ASSUMED table
  {id:'tm1',name:'فريق الشباب',leader:'أحمد السيد',members:42,month_hours:310},{id:'tm2',name:'لجنة البيئة',leader:'م. إسلام فتحي',members:28,month_hours:190},{id:'tm3',name:'فريق الصحة',leader:'د. هالة',members:15,month_hours:96}],
 volunteer_tasks:[
  {id:'t1',title:'تنظيف الشارع الرئيسي',team_id:'tm1',team:'الشباب',starts_at:A(12,12,8),capacity:20,registered:12,hours:3,status:'open'},
  {id:'t2',title:'توزيع الشتلات',team_id:'tm2',team:'البيئة',starts_at:A(12,6,9),capacity:10,registered:5,hours:2,status:'open'},
  {id:'t3',title:'مساعدة كبار السن',team_id:'tm3',team:'الصحة',starts_at:A(12,10,10),capacity:20,registered:20,hours:4,status:'full'}],
 vol_members:[ // ASSUMED (view over profiles + hours)
  {id:'vm1',name:'أحمد السيد',team:'الشباب',hours:41,badges:4,last:'أمس'},{id:'vm2',name:'منى إبراهيم',team:'البيئة',hours:34,badges:3,last:'منذ 3 أيام'},{id:'vm3',name:'محمد عبد الرحمن',team:'الشباب',hours:18,badges:3,last:'اليوم'}],
 vol_attendance:[ // ASSUMED
  {id:'va1',task_id:'t1',name:'أحمد السيد',reg:'مسجل',state:'verified',at:'8:04 ص',by:'م. إسلام'},{id:'va2',task_id:'t1',name:'منى إبراهيم',reg:'مسجل',state:'waiting'},{id:'va3',task_id:'t1',name:'حسن عطية',reg:'مسجل',state:'absent'}],
 volunteer_hours:[
  {id:'h1',user_name:'أحمد السيد',task_title:'تنظيف الشارع',hours:3,proposed_by:'أحمد (قائد)',status:'pending'},
  {id:'h2',user_name:'منى إبراهيم',task_title:'توزيع الشتلات',hours:2,proposed_by:'م. إسلام',status:'pending'},
  {id:'h3',user_name:'حسن عطية',task_title:'تنظيف الشارع',hours:3,proposed_by:'أحمد (قائد)',status:'approved'}],
 vol_badges:[ // ASSUMED
  {id:'b1',name:'البداية',cond:'أول مهمة',holders:86},{id:'b2',name:'متطوع نشيط',cond:'5 مهام',holders:41},{id:'b3',name:'متطوع فضي',cond:'25 ساعة',holders:19}],
 blood_campaigns:[
  {id:'bc1',village_id:'v1',title:'حملة الوحدة الصحية',org:'بنك دم بليبس',campaign_date:A(12,11,9),capacity:80,reg_open:true,status:'open'},
  {id:'bc2',village_id:'v1',title:'حملة الشتاء',org:'بنك دم بليبس',campaign_date:A(12,26,9),capacity:80,reg_open:false,status:'draft'}],
 blood_registrations:[
  {id:'br1',campaign_id:'bc1',name:'محمد ع.',blood_type:'O+',phone:'0100 ••• 4567',contact_pref:'واتساب',confirmed:true},
  {id:'br2',campaign_id:'bc1',name:'هدى ف.',blood_type:'A+',phone:'0111 ••• 8821',contact_pref:'اتصال',confirmed:true},
  {id:'br3',campaign_id:'bc1',name:'كريم ص.',blood_type:null,phone:'0122 ••• 3390',contact_pref:'واتساب',confirmed:false}],
 ideas:[
  {id:'i37',village_id:'v1',title:'ملعب صغير للأطفال',body:'المساحة الفاضية جنب سور المدرسة تنفع تتحول لملعب بسيط للأطفال.',author:'محمد ع.',votes:142,category:'شباب',status:'study',admin_reply:'اللجنة بتدرس المساحة مع إدارة المدرسة...',created_at:A(11,20)},
  {id:'i38',village_id:'v1',title:'مكتبة عامة',body:'',author:'هدى ف.',votes:97,category:'تعليم',status:'published',created_at:A(11,22)},
  {id:'i39',village_id:'v1',title:'حديقة صغيرة',body:'',author:'كريم ص.',votes:0,category:'بيئة',status:'review',created_at:D(0)}],
 idea_history:[ // ASSUMED
  {id:'ih1',idea_id:'i37',status:'published',at:A(11,22),by:'م. هالة'},{id:'ih2',idea_id:'i37',status:'study',at:A(11,27),by:'م. هالة'}],
 idea_comments:[
  {id:'c1',idea_id:'i37',body:'تعليق مخالف...',on_title:'ملعب صغير',reason:'إساءة',flags:3,hidden:false},
  {id:'c2',idea_id:'i38',body:'دعاية...',on_title:'مكتبة عامة',reason:'دعاية',flags:2,hidden:false}]
};})();
