# CampusFlow Manual Test Checklist

| ID | Steps | Expected result | Result |
|---|---|---|---|
| FR-01 | Open the app and navigate the Dashboard. | The app loads as a single-page planner with visible primary navigation. | Pass |
| FR-02 | Open the Assignment editor. | The Add Assignment dialog opens and displays title, course, description, deadline, and status fields. | Pass |
| FR-03 | Submit an Assignment with an empty title. | Validation shows a title error and the Assignment is not saved. | Not run |
| FR-04 | Enter an Assignment title, course, deadline, and status, then save. | The Assignment is added to the Assignment list and the UI updates. | Pass |
| FR-05 | Edit an existing Assignment. | Its existing ID is preserved and the updated values appear after saving. | Not run |
| FR-06 | Delete an Assignment and confirm in the browser prompt. | The Assignment is removed after confirmation. | Not run |
| FR-07 | Cancel deletion or decline the confirmation prompt. | The Assignment remains unchanged. | Not run |
| FR-08 | Change an Assignment status from the list. | The status updates and the dashboard counts refresh. | Not run |
| FR-09 | Filter Assignments by Pending, In Progress, and Completed. | Each filter shows only Assignment records in that status. | Not run |
| FR-10 | Mark an Assignment Completed. | It is styled as completed and excluded from Pending/In Progress/Overdue calculations. | Not run |
| FR-11 | Open the Exam editor. | The Add Exam dialog opens with course, date, time, and location fields. | Not run |
| FR-12 | Submit an Exam with empty required fields. | Course, date, and time errors are shown and the Exam is not saved. | Not run |
| FR-13 | Enter valid Exam details and save. | The Exam is added to the sorted Exam list. | Not run |
| FR-14 | Create or load an unfinished Assignment whose deadline passed. | The Assignment is marked Overdue and counted in the Overdue card. | Pass |
| FR-15 | Edit an Exam. | Its existing ID is preserved and updated course/date/time/location values appear. | Not run |
| FR-16 | Delete an Exam and confirm in the browser prompt. | The Exam is removed after confirmation. | Not run |
| FR-17 | Cancel deletion or decline the confirmation prompt. | The Exam remains unchanged. | Not run |
| FR-18 | Enter values beyond title/course/description/location limits. | HTML limits and JavaScript validation prevent or report invalid over-limit values. | Not run |
| FR-19 | Enter invalid date, time, or deadline values. | Validation rejects malformed values and no invalid record is saved. | Not run |
| FR-20 | Reload after saving Assignments and Exams. | Valid records are restored from LocalStorage and remain in the correct lists. | Not run |
| FR-21 | Set LocalStorage to a non-array value or invalid JSON, then reload. | The app opens with empty lists and no console error. | Pass |
| FR-22 | Set an array containing one valid and one malformed Assignment, then reload. | The valid record remains visible and the malformed record is dropped. | Pass |
| FR-23 | Add Assignments and Exams within the next seven days and view the Dashboard. | Both types appear in one date-time-sorted Upcoming list. | Pass |
| FR-24 | Inspect a merged Upcoming item. | It shows an Assignment or Exam badge, the title/course, date/time, and remaining label. | Pass |
| FR-25 | Test local dates for later today, tomorrow, and five days ahead. | The remaining labels are “Today”, “Tomorrow”, or “In 5 days” using local calendar days. | Pass |
| FR-26 | Test a Completed assignment due tomorrow, a past Exam, and a 10-day assignment. | Completed and past items are excluded; a 10-day assignment is outside the seven-day range. | Pass |
| FR-27 | Leave the page open past a deadline or switch back to it after time passes. | The 60-second/visibility refresh updates Overdue and Upcoming data without a reload. | Not run |
| FR-28 | Open either dialog and press Cancel or Escape. | The dialog closes without saving and focus returns to the opening control. | Pass |
| FR-29 | View the app at 320px, 768px, and 1280px. | There is no horizontal scrolling; controls are usable and layouts fit at each width. | Pass |
| FR-30 | Simulate LocalStorage quota or disabled-storage failure while saving. | A clear #save-error message appears and the app continues working in memory. | Pass |

## Required Security and Boundary Cases

| Case | Steps | Expected result | Result |
|---|---|---|---|
| Assignment title injection | Type `<img src=x onerror=alert(1)>` as an assignment title and save. | The text renders literally as an Assignment title; no alert runs. | Pass |
| Unparseable LocalStorage | Set `campusflow_assignments` to `not json`, reload. | The app opens with an empty Assignment list and no console error. | Pass |
| Mixed stored records | Set `campusflow_assignments` to an array with one valid and one malformed record, reload. | The valid record displays and the malformed record is dropped. | Pass |
| Storage failure | Use browser tools or permissions to make LocalStorage writes fail, then save a record. | `#save-error` becomes visible with a clear message and the in-memory UI remains usable. | Pass |
| Past Exam | Add or load an Exam with yesterday’s date and any time. | The past Exam is not shown in Upcoming. | Pass |
| Exam in three days | Add or load an Exam three calendar days ahead. | It appears in Upcoming with the “Exam” badge and “In 3 days”. | Pass |
| Assignment due today | Add or load an assignment later today. | It appears in Upcoming with “Today”. | Pass |
| Assignment due tomorrow | Add or load an assignment tomorrow. | It appears in Upcoming with “Tomorrow”. | Pass |
| Assignment due in five days | Add or load an assignment five calendar days ahead. | It appears in Upcoming with “In 5 days”. | Pass |
| Assignment due in ten days | Add or load an assignment ten calendar days ahead. | It is not shown in Upcoming. | Pass |
| Completed assignment due tomorrow | Add or load a Completed assignment tomorrow. | It is not shown in Upcoming. | Pass |
| Overdue assignment | Add or load an unfinished assignment before now. | It is counted in Overdue and not shown in Upcoming. | Pass |
| Responsive 320px | Load the app and exercise navigation/dialogs at 320px wide. | No horizontal overflow; touch targets are at least 44px. | Pass |
| Responsive 768px | Load the app at 768px wide. | No horizontal overflow and the tablet layout is usable. | Pass |
| Responsive 1280px | Load the app at 1280px wide. | No horizontal overflow and the desktop layout is usable. | Pass |
