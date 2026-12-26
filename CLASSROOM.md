# Dinuka Perera Mathematics · Grade 6 classroom setup

GitHub keeps the code. Supabase runs the accounts and database. The website requires an enabled account. Missing configuration or an unavailable service keeps the site locked. The client gate does not make static files private. No paid services or student email inboxes are required for this pilot.

## පළමු සැකසුම

1. [Supabase Dashboard](https://supabase.com/dashboard) වෙත පිවිස Free සැලසුමෙන් මේ වෙබ් අඩවිය සඳහා වෙනම ව්‍යාපෘතියක් සාදන්න. GitHub ගිණුමෙන් පිවිසීම පමණක් ප්‍රමාණවත් නැහැ.
2. Authentication settings තුළ සාමාන්‍ය පරිශීලකයන්ට නව ගිණුම් සෑදීමේ අවසරය (Allow new users to sign up) අක්‍රිය කරන්න. Email හා password මගින් පිවිසීම සක්‍රියව තබන්න. Anonymous sign-ins අක්‍රිය කරන්න.
3. [Database SQL](supabase/migrations/202612260001_classroom.sql) ගොනුවේ Raw පිටපත SQL Editor එකට ඇතුළත් කර එක් වරක් Run කරන්න. Git integration මගින් මෙම migration එක දැනටමත් ක්‍රියාත්මක වී ඇත්නම් නැවත ධාවනය නොකරන්න.
4. Authentication → Users තුළ ඔබේ සැබෑ විද්‍යුත් තැපැල් ලිපිනය හා ශක්තිමත් මුරපදයක් යොදා පළමු ගුරු ගිණුම සාදන්න. ලිපිනය තහවුරු කර එම ගිණුමේ UID එක පිටපත් කරන්න. පහත YOUR-TEACHER-UID වෙනුවට ඒ අගය යොදා SQL Editor එකේ ධාවනය කරන්න. ශිෂ්‍ය ගිණුමක් සඳහා මෙය නොකරන්න.

```sql
insert into public.dp_people(id,code,name,teacher,medium)
values ('YOUR-TEACHER-UID'::uuid,'TEACHER-DP','Dinuka Perera',null,'si');
```

5. Edge Functions තුළ **classroom** නමින් function එකක් සාදා [index.ts](supabase/functions/classroom/index.ts) ගොනුවේ සම්පූර්ණ Raw පිටපත ඇතුළත් කර Deploy කරන්න. JWT verification සක්‍රියව තබන්න. Function එක තුළ Auth සේවාව මගින් සෑම ඉල්ලීමකටම පරිශීලකයා තහවුරු කරයි. SUPABASE_URL හා SUPABASE_SERVICE_ROLE_KEY යන server secrets function එකට තිබිය යුතුයි. කිසිදු රහස් යතුරක් GitHub වෙත නොදමන්න.
6. Project Connect / API Keys වෙතින් Project URL හා **sb_publishable_** වලින් ඇරඹෙන පොදු යතුර ලබාගන්න. [class-config.js](Grade6_Source/js/class-config.js) ගොනුවේ හිස් අගයන් දෙක පමණක් පුරවන්න. URL එක අවසානයට / යොදන්න එපා.

```js
window.DP_CLASS={url:'https://PROJECTREF.supabase.co',key:'sb_publishable_REPLACE_ME'}
```

7. වෙබ් අඩවිය යාවත්කාලීන වූ පසු Sign in → ගුරු ගිණුම → ගුරු පුවරුව → සිසුවකු එක් කරන්න. එක් එක් සිසුවාට වෙනස් ශිෂ්‍ය අංකයක් හා වෙනස් මුරපදයක් පෞද්ගලිකව ලබා දෙන්න.

## Deployment notes

Keep the website publish directory at Grade6_Source. No frontend build is required. The backend is separate. If using the Supabase CLI instead of the dashboard, link a new dedicated project, apply the migration with `supabase db push` and deploy with `supabase functions deploy classroom`. Do not deploy the function without its internal getUser and ownership checks. Use the supplied school-owner SQL manually once. The synthetic addresses dp6-ID@example.com are internal login identifiers only. Never enable outbound email flows for these student aliases. Use teacher resets.

## Before enrolling children

- Use two fictional students and a second test teacher first. Verify that a student cannot open the roster and each teacher can only see their own students. Disable a test student and try signing in again. Re-enable and verify password reset.
- Try all three game families. Wait for Results synced. Sign out, then sign in in another browser. Completed scores and adventure unlocks should return. Check that practice never unlocks adventure games. Previous guest saves are left untouched and are not used by signed-in accounts.
- Check a student detail page, active minutes, class filter and CSV in both languages. After signing out on a shared device close all tabs and keep downloaded files private.
- Explain the data collected to families before use. Prefer nicknames or initials. Collect no birthdays, student email addresses or phone numbers. Decide how long to retain records. Disable access from the dashboard, or delete the student from Supabase Auth to remove linked records via cascading deletes. Removing a teacher requires reassigning or removing students first.
- Scores are calculated in the browser and validated for type and range on the server. They are for formative learning, not secure examinations. Activity is an estimate based on visible, focused tabs with recent interaction. Last active includes login. Timed counts are separate from percentage averages. Unfinished work, local settings and unsent attempts do not transfer. Sign in again for other-device results. Avoid simultaneous play on multiple devices.
- Monitor Supabase database, egress and function usage. Active tabs send a usage heartbeat about once per active minute. Free projects can pause. Keep backups and test restore procedures before relying on the system.

## Local checks

From the repository root with Node 24 or newer run `node tests/sign-in.cjs`, `node tests/classroom.cjs` and `node tests/classroom-edge.cjs`. These use mocks and do not replace live database and authentication tests.

[Supabase function deployment](https://supabase.com/docs/guides/functions/quickstart-dashboard) · [Authentication](https://supabase.com/docs/guides/functions/auth) · [Server secrets](https://supabase.com/docs/guides/functions/secrets)
