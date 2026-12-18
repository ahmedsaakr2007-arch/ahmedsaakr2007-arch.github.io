# The demo recordings

Each file here is a recording of the real app running, driven through a browser. No
slides, no voice-over: the screens carry it. This note says how to get the same take
again, because the difference between a good take and a wasted morning is knowing which
demo account and which data state produced it.

## paytime-demo.mp4 (38 s, 754 KB)

PayTime, attendance and payroll. Source: `ahmedsaakr2007-arch/08-attendance-and-payroll`.

- **Data state:** a fresh database. Delete `paytime.db` in the project folder and start
  the app; it seeds itself with demo people, shifts and time entries.
- **Take:** open the portal (it lands on an employee's own page; the first take was Layla
  Mansour), let the live clock and the week's hours show, then the admin console →
  Timesheets → "Approve everything shown", then Payroll → "Create payroll run" and hold on
  the finished run: gross $107,540, deductions $32,215, net $75,325, 32 payslips.
- **Careful:** the payroll button is "Create payroll run" only while no draft run exists
  for that period. If one does, open it instead of creating another, or reset the database.
- **Do not use:** the shared kiosk, until the fix of 18 December is in the build you run.
  Before it, every code was refused.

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
