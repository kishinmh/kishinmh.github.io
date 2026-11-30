# Updating News & talks

Start with the latest publishing branch. Edit `assets/js/news.js`, the source for the News & talks column on kkpatel.ttic.edu.

- Check for duplicates by date and event. Insert the new entry once, newest first, without removing earlier items or other events on the same day.
- Follow the existing date, label and content format. For a completed talk, use “Gave a talk at …”. Use the speaker’s details or an official program; do not guess a day when only the month is known.
- Run `node --check assets/js/news.js` and `node scripts/sync-news.mjs`. The latter refreshes the first four items and the expandable archive in the initial HTML for readers and crawlers without JavaScript. Commit the generated change to `index.html` with the source edit.
- Check the item’s position, wording and links. After an authorized deployment, verify the result on https://kkpatel.ttic.edu/ before reporting it live.
