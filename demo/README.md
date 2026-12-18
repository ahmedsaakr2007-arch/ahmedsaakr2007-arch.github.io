# The demo recordings

Each file here is a recording of the real app running, driven through a browser. No
slides, no voice-over: the screens carry it. This note says how to get the same take
again, because the difference between a good take and a wasted morning is knowing which
demo account and which data state produced it.

## paytime-demo.mp4 (26 s, 344 KB)

PayTime, attendance and payroll. Source: `ahmedsaakr2007-arch/08-attendance-and-payroll`.

- **Data state:** a fresh database. Delete `paytime.db` in the project folder and start the app.
- **Take:** the kiosk keypad, code 1002 then PIN 9352, the green "Clocked out: Omar Khaled", then the
  Payroll screen: next payroll Dec 07 - Dec 20, 32 people, gross $107,540, net $75,325, and the payslips
  with hours and overtime.
- **Careful:** the seed leaves Omar Khaled clocked in, so the kiosk clocks him out; that is the green
  confirmation to expect. Someone who is not clocked in may have approved time off and be refused
  (1010, Ziad Morsy, is one), so check the data before choosing a code.
- **Kiosk note:** before the fix of 18 December the keypad could not find anyone, because every code
  carries a letter and the lookup took the digits literally. The take needs a build from that fix on.

## ironpulse-demo.mp4 (25 s, 326 KB)

IronPulse, gym management. Source: `ahmedsaakr2007-arch/IronPulse-Gym-Source-PyInstaller`.

- **Data state:** the seeded demo database (64 members, five weeks of classes), first run.
- **Sign in:** the login page lists demo accounts that fill themselves; the take uses
  "Owner · sees everything".
- **Check-in code:** **GM1002** — Ali Fathy, active, "Welcome in". GM1001 is Tarek Said
  whose plan expired on 2026-12-08, and the desk correctly refuses him; do not use it for
  a first take, the refusal is right but it teaches the wrong thing in the first seconds.
- **Take:** login page → the owner account → dashboard (56 active members, this month's
  collections) → Check-in desk → type GM1002 → the green card and the new entry in
  Latest entries.

## parcelway-demo.mp4 (25 s, 391 KB)

ParcelWay, courier and parcel tracking. Source: `ahmedsaakr2007-arch/16-courier`.

- **Data state:** the seeded demo database, first run. No sign-in is needed for either half.
- **Take:** the landing page, then "Show a demo parcel" (waybill PW4810929605, out for delivery, seven-stage bar and the tracking history), scroll the history, then "Open my account" and the dashboard for Rania Helmy: 9 on the way, 2 running late, COD EGP 3,400, unpaid EGP 1,465.37.
- **Careful:** "Show a demo parcel" builds the waybill from the sample data on each click, so the number in a re-recording will differ from the one in the video.

## servedesk-demo.mp4 (23 s, 499 KB)

ServeDesk, IT service desk. Source: `ahmedsaakr2007-arch/11-it-helpdesk`.

- **Data state:** the seeded demo database, first run. No sign-in.
- **Take:** the landing page, then "I am an IT agent", then Ahmed Soliman's workspace: five tickets assigned, one SLA breached, the group queue with Take it buttons, then INC0000327, VPN says authentication failed, with its state buttons and fields.
- **Careful:** the SLA column is the point of the shot; keep it in frame rather than scrolling past it.

## Not recorded: ParkSense

ParkSense signs in against a live Supabase project (`PS_SUPABASE_URL`, `PS_SUPABASE_ANON_KEY`). With neither, the sign-in screen says the service is unavailable and nothing behind it renders, so there is no demo to drive. A recording would need either real project keys or a change to the app to allow a local session, and neither belongs in a portfolio recording.
