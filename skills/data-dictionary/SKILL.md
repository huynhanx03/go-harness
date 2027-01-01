---
name: data-dictionary
description: Writes and maintains short notes on what database tables, columns and status values really mean, taken from the code that writes them, so that later data questions get the right number. Use when asked to document tables, build a data dictionary or give an agent context about a database, explain what a column or status value means, or when two people get different numbers for the same question. Skip answering a one-off data question, and skip designing or migrating a schema; use software-engineering for those.
---

Produce one short note per table that prevents a wrong number. A query can run, return a believable figure and still count the wrong thing, because the meaning of the data is in the code that writes it, not in the column names. Do not copy the schema: any database tool already shows it.

The user's instructions and the project's own instructions win over the defaults here. If nobody can answer a question, write the most likely meaning, mark it `unconfirmed`, and continue.

## 1. Pick the tables

Start from the questions people ask, and take the tables that answer them. Ten good notes beat a hundred thin ones. Skip a table that nobody asks about.

## 2. Find the meaning

Look in this order. Stop when each line you plan to write has a source.

1. **Every writer** of the table: which code sets each column, at what moment, and what the other branches set. Search for updates as well as inserts, and for other services and jobs that write to the same table.
2. **Constants and enums** for the status, type and reason values.
3. **Reports, dashboards and existing queries:** they show how the business counts, including the filters that everyone forgets to mention.
4. **Migrations:** unit, default, and the date from which a column is filled. Older rows may hold the default or a backfilled value.

Then compare with the data, read-only: the distinct values with their counts, the first and last date, the share of nulls, and whether the supposed key is unique. The code says why a value exists; the data says whether it does.

- Never explain a column from its name alone. If you find no writer, write `unknown`.
- A value that appears in the data but not in the code goes under `Unknown`, with how you found it.
- What counts as "cancelled", "active" or "revenue" is a business decision. Take it from a report or from the owner. If neither exists, propose one and mark it `unconfirmed`.

## 3. Write the note

Put it where the project keeps such notes. Otherwise use one file per table in one folder, and link that folder from the project's agent instructions so that it is found before the first query.

```markdown
# <table>
One row is <what>. Key: <column>. Written by `<path>`. Checked at <version or commit>, <date>.

- **status:** 1 <meaning>, 2 <meaning>, ...
- **Counts as <business term>:** <exact filter>. Not <the value people add by mistake>, because <reason>. (<source>, or unconfirmed)
- **Always filter:** <test rows, deleted rows, ...>
- **Time:** stored in <zone>; the business day is <zone>. Use <column> for <event>, not <the similar column>.
- **Money:** <unit>, <sign of refunds>, <before or after discount>.
- **Joins:** <other table> has several rows per <key>; the current one is <rule>.
- **Unknown:** <what could not be established>
```

- Keep a line only if a reader without it would write a different query. Drop the headings that do not apply.
- State each definition once. A metric built from several tables gets its own note with the exact formula, and the table notes link to it.
- Point to the code by path, so that the next reader can check it again.
- Leave out customer data, sample rows, secrets, and row counts that will be old next week.

## 4. Prove it

Take two or three real questions whose answers are known. Give them to a fresh reader who has only the notes and the database, and compare the numbers. When a number is wrong, fix the smallest line that caused it and ask again. Keep the questions as the test for the next change. If you cannot run this, say that the notes are untested.

## 5. Keep it true

- When a change touches code that writes a described column, update the note in the same change.
- When the note and the code disagree, the code wins for what is stored, and the owner wins for what the business counts. Fix the note.
- When someone corrects a number, add the missing line to the note, not only to the conversation.

Stop when every line has a source or a mark, and the known questions come out right.

End your reply with the `unconfirmed` definitions as short questions for the owner, most used first. Give each one its choices and how far the number moves between them, for example "Does 'cancelled' include orders nobody accepted? Without: 22, with: 59." One confirmed answer is worth more than another page of notes.
