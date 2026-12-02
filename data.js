/* DATA LAYER: the only place that creates a backend client.
 *
 * The UI never imports supabase or the mock directly. Every screen calls the global `SB`,
 * a Supabase-style query builder:  SB.from(table).select().eq().order().limit() / .insert() / .update() / .delete(),
 * SB.rpc(name,args), SB.auth.signInWithPassword / getSession / signOut.
 * `SB` is created here from config.js:
 *   MODE 'mock' (default, shipped): in-memory sample data from mock.js + mockx.js. No network.
 *   MODE 'real': supabase-js (vendored in supabase.js) with SUPABASE_URL + SUPABASE_ANON_KEY (public anon key only).
 *     Row-level security does the permissions; the staff gate is rpc('is_staff'). Not wired or tested in this build.
 * A real adapter only has to honour this interface and the table/column contract listed below.
 *
 * TABLE CONTRACT (columns the UI reads/writes). "UI-only" = not in the backend schema map you gave us, mock-only for now.
 *   announcements  title, body, image_url, link_url, notify, show_in(slider|notify|both|none), slider_order, publish_at, duration_days, status, place_text, audience
 *   notifications  title, body, audience(all|self|volunteers), link_ref, recipients_count, opened_count      rpc notification_audience_count(p_audience,p_value)
 *   app_settings   key, value (slider_max, slider_auto_rotate, slider_auto_rotate_seconds)
 *   service_numbers, places (+hide_exact_location), villages, profiles(id, full_name, phone, role, village_id, avatar_url, is_active)
 *   initiatives    id, village_id, title, kind, category, description, place, starts_at, ends_at, capacity, cancel_deadline_hours, registration_open, waitlist_enabled, status
 *   initiative_registrations  initiative_id, user_id, show_name, waitlisted, created_at   (registered = rows with waitlisted=false)
 *   projects       id, village_id, idea_id, title, category, progress, status(active|done|proposed), financial_report_status(draft|approved|null), before_text, after_text, before_after_status
 *   project_stages id, project_id, name, stage_date, status(pending|in_progress|done), sort_order
 *   vol_teams id,name,leader_name | vol_members id,team_id,user_id,joined_at | vol_attendance id,task_id,user_id,qr_token,checked_in_at | vol_badges id,user_id,badge,awarded_at,awarded_by
 *   volunteer_tasks id,title,team_id,starts_at,ends_at,capacity,status   (registered = count of vol_attendance rows for the task; duration = ends_at - starts_at; logged hours = sum of approved volunteer_hours)
 *   volunteer_hours id,user_id,task_id,hours,status(pending|approved|rejected),proposed_by(uuid null),approved_by,approved_at
 *   blood_campaigns id,village_id,title,org,campaign_date,capacity,reg_open,status | blood_registrations campaign_id,name,phone,blood_type,contact_pref,confirmed(bool default false)
 *   ideas id,village_id,user_id,title,body,category,status(new|published|studying|needs_info|approved|became_project|implemented|not_feasible),admin_reply,rejection_reason
 *   idea_votes idea_id,user_id | idea_history id,idea_id,status,note,changed_by,created_at | idea_comments id,idea_id,user_id,author_name,body,hidden,hidden_by,hidden_at | idea_comment_reports id,comment_id,user_id,reason,created_at  (staff may DELETE report rows: dismiss/keep)
 *   reports, report_status_history, report_events, audit_log(action,entity,entity_id,meta)
 *   vol_attendance task_id,user_id,qr_token,checked_in_at,verified_by(uuid) (absent = checked_in_at null after the task starts) | badge_defs id,badge(key stored in vol_badges.badge),name,condition | manual badge grant = vol_badges.awarded_by not null.
 *   Per the partner's final schema answers. NOTE: the mock UI of v0.9/v1.0 still reads some of these through the earlier UI-only fields, see BUILD-NOTES.
 */
(function(){
  const C=window.QAWM_CFG=window.QAWM_CFG||{};
  C.mode=C.mode||'mock';
  C.mock=C.mode!=='real';               // legacy flag used by screens for demo-only behaviour
  window.createDataClient=function(){
    if(C.mock)return window.mockClient();
    if(!C.url||!C.key)throw new Error('MODE real needs SUPABASE_URL and SUPABASE_ANON_KEY in config.js');
    return supabase.createClient(C.url,C.key);
  };
})();
