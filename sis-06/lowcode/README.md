# Low-code build: Google Sheets

The live implementation is in the student's Google Sheets workbook, on the `SIS 06` tab:

https://docs.google.com/spreadsheets/d/1GIMCKWbbZqfMT8387MoVgmW7uzBKJDqU_OudICOO9qY/edit?gid=1202309582#gid=1202309582

The earlier `Availability` tab was left intact. The new tab contains nine input rows (T1–T9), formulas for availability, reason code and feedback, and the unchanged B1/B2 booking source. Its formulas apply the same ordering as `code/src/booking.ts`: invalid positive-integer duration, past start, duration over 120, end after 24:00, blocked room, overlap, available. Formula arguments use semicolons because of the sheet locale.

`sis06-results.csv` is a real Google Sheets CSV download of the calculated SIS 06 tab. CSV preserves the displayed result values, not the formulas; the formulas are inspectable in the live sheet. No result is simulated or manually typed into the output columns.

Restrictions: the sheet depends on Google Sheets and account access, and the CSV is a static snapshot. The formulas do not save a new reservation or connect to campus systems. The share audience should be verified by the owner before submitting.
