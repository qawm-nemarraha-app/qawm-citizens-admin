// Tiny in-memory stand-in for the supabase client, used when QAWM_CFG.mock is true. Sample data only, labelled (تجريبي).
window.mockClient=function(){
const D=(d)=>new Date(Date.now()-d*864e5).toISOString();
const P1='11111111-0000-0000-0000-000000000001',P2='11111111-0000-0000-0000-000000000002',P3='11111111-0000-0000-0000-000000000003';
const db={
 profiles:[{id:P1,full_name:'م. هالة صبري',role_label:'منسقة',phone:'01005550100',role:'editor',is_active:true},{id:P2,full_name:'إسلام فتحي',phone:'01005550101',role:'moderator',is_active:true},{id:P3,full_name:'أحمد علي (تجريبي)',phone:'01001112222',role:'citizen',is_active:true}],
 reports:[
  {id:'r1043',report_no:1043,user_id:P3,title:'إنارة شارع المدرسة',description:'3 أعمدة إنارة مش شغالة من أول شارع المدرسة لحد المسجد. (تجريبي)',category:'كهرباء وإنارة',status:'new',priority:'high',assigned_to:null,landmark:'أمام مخبز الحاج صلاح',is_sensitive:false,is_demo:true,created_at:D(1)},
  {id:'r1039',report_no:1039,user_id:P3,title:'تسريب مياه العزبة',description:'تسريب مياه في شارع العزبة (تجريبي)',category:'مياه وصرف',status:'in_review',priority:'normal',assigned_to:P2,is_demo:true,created_at:D(5)},
  {id:'r1036',report_no:1036,user_id:P3,title:'حفرة الطريق الزراعي',description:'حفرة في الطريق الزراعي (تجريبي)',category:'طرق ورصف',status:'in_progress',priority:'normal',assigned_to:P2,is_demo:true,created_at:D(4)},
  {id:'r1030',report_no:1030,user_id:P3,title:'تجمع قمامة',description:'تجمع قمامة عند مدخل القرية (تجريبي)',category:'نظافة',status:'new',priority:'normal',assigned_to:null,is_demo:true,created_at:D(0.1)},
  {id:'r1021',report_no:1021,user_id:P3,title:'كسر ماسورة',description:'كسر ماسورة قرب المسجد (تجريبي)',category:'مياه وصرف',status:'resolved',priority:'normal',assigned_to:P2,is_demo:true,created_at:D(12)},
  {id:'r990',report_no:990,user_id:P3,title:'رصف فرعي',description:'رصف الطريق الفرعي (تجريبي)',category:'طرق ورصف',status:'resolved',priority:'normal',assigned_to:P2,is_demo:true,created_at:D(75)}],
 report_status_history:[{id:1,report_id:'r1043',status:'new',note:null,changed_by:null,created_at:D(1)},{id:2,report_id:'r1021',status:'resolved',note:'تم الإصلاح',changed_by:P2,created_at:D(0.2)}],
 ideas:[{id:'i37',title:'ملعب للشباب (تجريبي)',body:'',status:'new',category:'شباب',created_at:D(2)}],
 volunteer_tasks:[{id:'t1',title:'تشجير الترعة (تجريبي)',starts_at:new Date(Date.now()+2*864e5).toISOString(),capacity:20,status:'open'}],
 volunteer_hours:[{id:'h1',user_id:P3,task_id:'t1',hours:3,status:'pending',created_at:D(1)}],
 news:[{id:'n1',title:'مياه الشرب: صيانة الخط الرئيسي (تجريبي)',body:'',category:'مرافق',status:'published',published_at:D(3)}],
 announcements:[
  {id:'a1',title:'يوم تشجير الترعة',body:'هنزرع 120 شجرة على جانبي الترعة...',status:'published',publish_at:'2026-12-01T08:00:00',duration_days:4,notify:false,show_in:'slider',slider_order:1,link_url:'مبادرة: يوم تشجير الترعة',image_url:'green-trees.jpg',place_text:'ترعة العزبة · 9 صباحًا',created_at:D(4)},
  {id:'a2',title:'قافلة طبية مجانية',body:'',image_url:'medical.jpg',status:'approved',publish_at:'2026-12-08T08:00:00',duration_days:2,notify:true,show_in:'both',slider_order:2,created_at:D(5)},
  {id:'a3',title:'بدء تسجيل المتطوعين',body:'',status:'draft',publish_at:null,duration_days:null,notify:false,created_at:D(6)},
  {id:'a4',title:'نتيجة دوري الشباب',body:'',status:'archived',publish_at:'2026-11-15T08:00:00',duration_days:5,notify:false,show_in:'none',created_at:D(7)},
  {id:'a5',title:'حملة التبرع بالدم',body:'',image_url:'blood.jpg',status:'published',publish_at:'2026-12-06T08:00:00',duration_days:5,notify:false,show_in:'slider',slider_order:3,_nolist:true,created_at:D(8)}],
 notifications:[{id:'n1',title:'قافلة طبية',recipients_count:412,opened_count:280,created_at:D(1)},{id:'n2',title:'تذكير الحملة',recipients_count:214,opened_count:158,created_at:D(2)},{id:'n3',title:'نتيجة الدوري',recipients_count:390,opened_count:199,created_at:D(3)}],
 villages:[{id:'v1',name:'أم عجرم',sort:1},{id:'v2',name:'العزبة (تجريبي)',sort:2}],
 service_numbers:[{id:1,name:'الإسعاف',number:'123',village_id:'v1',category:'emergency',role:null,is_locked:true,status:'approved',updated_at:D(300),created_at:D(300)},{id:2,name:'الوحدة الصحية',number:'0100 555 0101',village_id:'v1',category:'local',role:'تجريبي',is_locked:false,status:'approved',updated_at:'2026-11-25T10:00:00',created_at:D(200)},{id:3,name:'مجلس المدينة',number:'0100 555 0102',village_id:'v1',category:'official',role:null,is_locked:false,status:'approved',updated_at:'2026-08-10T10:00:00',created_at:D(190)},{id:4,name:'مفتش الري',number:'0100 555 0103',village_id:'v1',category:'مرافق',role:null,is_locked:false,status:'pending',updated_at:'2026-11-20T10:00:00',created_at:D(180)}],
 places:[{id:'pl1',village_id:'v1',name:'الوحدة الصحية بأم عجرم',type:'صحة',hours_text:'8 ص – 8 م',lat:31.4521,lng:31.7012,published:true,created_at:D(100)},{id:'pl2',village_id:'v1',name:'مكان تجريبي ١',type:'صحة',hours_text:'',lat:31.4542,lng:31.6946,published:true,created_at:D(90)},{id:'pl3',village_id:'v1',name:'مكان تجريبي ٢',type:'تعليم',hours_text:'',lat:31.4564,lng:31.7039,published:true,created_at:D(80)}],
 app_settings:[{key:'slider_max',value:'5'},{key:'slider_auto_rotate',value:'true'},{key:'slider_auto_rotate_seconds',value:'6'}],
 audit_log:[],slides:[]
};
Object.assign(db,window.MOCK_EXTRA||{});(window.MOCK_EXTRA_PROFILES||[]).forEach(p=>db.profiles.push(p));
(function(){for(let k=0;k<10;k++)db.reports.push({id:"rx"+k,report_no:1000-k,user_id:P3,title:"بلاغ تجريبي "+(k+1),description:"(تجريبي)",category:"نظافة",status:"new",priority:"normal",assigned_to:null,is_demo:true,created_at:D(8+k)});for(let k=0;k<6;k++)db.ideas.push({_nolist:true,id:"ix"+k,title:"فكرة تجريبية "+(k+1),body:"",status:"new",category:"شباب",created_at:D(3+k)})})();
let sess=null;let seq=5000;const uid=()=>'g'+(++seq);
function q(t){const st={t,f:[],o:null,lim:null,op:'select',row:null,count:false,head:false,single:false};
 const run=()=>{let rows=(db[t]||[]).slice();
  for(const f of st.f){rows=rows.filter(r=>{const v=r[f[1]];switch(f[0]){case'eq':return v==f[2];case'in':return f[2].includes(v);case'lt':return v<f[2];case'gte':return v>=f[2];case'lte':return v<=f[2];case'not':return v!=null;default:return true}})}
  if(st.op==='insert'){const r=Object.assign({id:uid(),created_at:new Date().toISOString()},st.row);(db[t]=db[t]||[]).push(r);return{data:r,error:null}}
  if(st.op==='update'){rows.forEach(r=>{if(t==='reports'&&st.row.status&&st.row.status!==r.status)db.report_status_history.push({id:uid(),report_id:r.id,status:st.row.status,note:st.row.resolution_note||null,changed_by:sess&&sess.user.id,created_at:new Date().toISOString()});Object.assign(r,st.row)});return{data:rows[0]||null,error:null}}
  if(st.op==='delete'){db[t]=(db[t]||[]).filter(r=>!rows.includes(r));return{data:null,error:null}}
  if(st.o){rows.sort((a,b)=>(a[st.o[0]]>b[st.o[0]]?1:-1)*(st.o[1]?1:-1))}
  if(st.lim)rows=rows.slice(0,st.lim);
  if(st.head)return{count:rows.length,data:null,error:null};
  if(st.single)return{data:rows[0]||null,error:null};
  return{data:rows,count:rows.length,error:null}};
 const b={select(c,o){if(st.op==='select'){st.count=o&&o.count;st.head=o&&o.head}return b},insert(r){st.op='insert';st.row=r;return b},update(r){st.op='update';st.row=r;return b},delete(){st.op='delete';return b},
  eq:(k,v)=>(st.f.push(['eq',k,v]),b),in:(k,v)=>(st.f.push(['in',k,v]),b),lt:(k,v)=>(st.f.push(['lt',k,v]),b),gte:(k,v)=>(st.f.push(['gte',k,v]),b),lte:(k,v)=>(st.f.push(['lte',k,v]),b),not:(k)=>(st.f.push(['not',k]),b),
  order(k,o){st.o=[k,!o||o.ascending!==false];return b},limit(n){st.lim=n;return b},single(){st.single=true;return b},select2(){return b},then(res,rej){return Promise.resolve(run()).then(res,rej)}};
 return b}
return{from:q,auth:{getSession:async()=>({data:{session:sess}}),signInWithPassword:async({email,password})=>{if(password==='demo'){sess={user:{id:/^01005550199/.test(email)?'u-admin':P1}};return{error:null}}return{error:{message:'bad'}}},signOut:async()=>{sess=null}},rpc:async(n,a)=>({data:n==='is_staff'?true:n==='notification_audience_count'?({volunteers:214,all:db.profiles.length+1200,self:1})[a.p_audience]:null,error:null})}};
