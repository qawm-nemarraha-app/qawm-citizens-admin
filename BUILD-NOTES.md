
## v0.6 additions: W08-W22 (mock mode)
Files: community.js (initiatives, projects, volunteering tabs, blood, ideas/comments), ui.js (shared list/dialog helpers), mockx.js (sample data, PDF rows).
Logo: config.js `logo:'project'` is the default (plain seal in sidebar and login, gear-badge favicon). Other values: 'crest', 'pdf'.
Tables used as in the partner map: initiatives, projects, volunteer_tasks, volunteer_hours, blood_campaigns, blood_registrations, ideas, idea_comments, notifications (link_ref), app_settings.
ASSUMED (not in the partner map, please confirm names or tell us what to use):
- project_stages(project_id,title,due,status,sort) for W11 stages
- vol_teams(name,leader,members,month_hours) for W12 (volunteer_tasks.team_id has no teams table listed)
- vol_members (list over profiles + hours) for W14
- vol_attendance(task_id,name,state verified|waiting|absent,at,by) for W15 and the QR scan token
- vol_badges(name,cond,holders) for W17
- idea_history(idea_id,status,at,by) for the W21 timeline
- initiatives.registered (count of registrations; table name unknown), blood_registrations.confirmed
- ideas.votes (should come from idea_votes count), ideas.author (join profiles), idea_comments.reason/flags (reports table unknown)
- idea status values used: review, published, study, rejected, converted

## Fonts and icons (extracted from the PDF with pdffonts / pdftohtml)
Embedded fonts: NotoKufiArabic-Bold, -SemiBold, -Medium; NotoSansArabic Regular, Medium, SemiBold, Bold, Black; LiberationSans (+Bold) and DejaVuSans only for symbols like "·", "›", "/" and Latin text (URL bar, "W" labels).
How the admin frame uses them: Kufi Bold = page titles, brand name, village name, avatar letter, KPI numbers, card titles. Sans Arabic SemiBold = table headers, buttons, chips, field labels, sidebar section titles. Sans Arabic Medium = sidebar items, filters, search. Sans Arabic Regular = body and table cells, active sidebar item, badges.
The build bundles these as woff files in fonts/ (Noto fonts are OFL licensed, free to ship). Before v0.7 the CSS only named the fonts, so a device without them fell back to Tahoma; now they load from fonts/.
Icons: the 56 icon shapes in icons.js come from the PDF vector paths (ids listed in icons.js), not from an icon library.
