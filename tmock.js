// Sample data for W28-W30 transparency. ASSUMED tables (not in the partner schema): transparency_reports, transparency_items, transparency_receipts.
(function(){const A=(m,d)=>new Date(2026,m-1,d,9,0).toISOString();const E=window.MOCK_EXTRA||(window.MOCK_EXTRA={});
E.transparency_reports=[{id:'tr1',title:'إنارة شارع المدرسة',budget:50000,status:'draft',approved_by:null,approved_at:null}];
E.transparency_items=[{id:'ti1',report_id:'tr1',title:'12 عمود إنارة',category:'مواد',amount:36000,spent_on:A(11,3),receipt_id:'rc1'},{id:'ti2',report_id:'tr1',title:'كابلات وتركيب',category:'مواد',amount:9500,spent_on:A(11,10),receipt_id:'rc2'},{id:'ti3',report_id:'tr1',title:'عمالة',category:'أجور',amount:3000,spent_on:A(11,15),receipt_id:null}];
E.transparency_receipts=[{id:'rc1',report_id:'tr1',title:'إيصال إنارة',amount:36000,file_url:null},{id:'rc2',report_id:'tr1',title:'إيصال كابلات',amount:9500,file_url:null}];})();
