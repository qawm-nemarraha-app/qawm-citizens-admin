// Sample data for W31-W44 (system screens). ASSUMED tables, not in the partner schema: user_directory, categories, village_stats. Mock only.
(function(){const T=(dd,h,m)=>{const d=new Date();d.setDate(d.getDate()-dd);d.setHours(h,m,0,0);return d.toISOString()};const E=window.MOCK_EXTRA||(window.MOCK_EXTRA={});
(window.MOCK_EXTRA_PROFILES=window.MOCK_EXTRA_PROFILES||[]).push({id:'u-admin',full_name:'مدير النظام (تجريبي)',phone:'01005550199',role:'admin',role_label:'مدير',is_active:true});
E.user_directory=[
 {id:'203',full_name:'محمد عبد الرحمن',role:'volunteer',joined_at:new Date(2026,8,5).toISOString(),last_login_at:T(0,9,0),is_suspended:false,place:'العزبة الشرقية',reports_count:4,approved_hours:18,ideas_count:2,phone:'01012340203'},
 {id:'204',full_name:'م. هالة صبري',role:'coordinator',joined_at:new Date(2026,7,10).toISOString(),last_login_at:T(0,8,0),is_suspended:false,place:'وسط البلد',reports_count:0,approved_hours:0,ideas_count:0,phone:'01005550100'},
 {id:'205',full_name:'م. أحمد الشريف',role:'moderator',joined_at:new Date(2026,7,2).toISOString(),last_login_at:T(1,10,0),is_suspended:false,place:'وسط البلد',reports_count:0,approved_hours:0,ideas_count:0,phone:'01005550105'},
 {id:'206',full_name:'كريم صلاح',role:'member',joined_at:new Date(2026,10,3).toISOString(),last_login_at:T(7,10,0),is_suspended:true,suspend_reason:'مخالفة قواعد التعليقات',place:'العزبة الغربية',reports_count:1,approved_hours:0,ideas_count:1,phone:'01012340206'}];
E.categories=[{id:'c1',name:'كهرباء وإنارة',kind:'reports',items_count:14,hidden:false,sort:1},{id:'c2',name:'مياه وصرف',kind:'reports',items_count:11,hidden:false,sort:2},{id:'c3',name:'شباب وأطفال',kind:'ideas',items_count:9,hidden:false,sort:3},{id:'c4',name:'قديم',kind:'ideas',items_count:1,hidden:true,sort:4}];
E.audit_log=[
 {id:'a1',actor_name:'م. إسلام',action:'غيّر الحالة إلى «جاري التنفيذ»',entity:'reports',target_label:'بلاغ #1043',created_at:T(0,14,40)},
 {id:'a2',actor_name:'م. هالة',action:'نشرت إعلان',entity:'news',target_label:'يوم تشجير الترعة',created_at:T(0,13,15)},
 {id:'a3',actor_name:'م. أحمد',action:'رد على فكرة',entity:'ideas',target_label:'ملعب صغير للأطفال',created_at:T(1,18,30)},
 {id:'a4',actor_name:'م. أحمد',action:'اعتمد 6 ساعات',entity:'volunteer_hours',target_label:'تنظيف الشارع',created_at:T(1,11,0)}];
E.village_stats=[{id:'v1',name:'أم عجرم',status:'base',coordinator:'م. هالة صبري',users:214,active_initiatives:7,current:true},{id:'v2',name:'عرب درويش',status:'preparing',coordinator:'أ. سامي فتحي',users:38,active_initiatives:2,current:false}];
E.vol_day_hours=[];
})();
