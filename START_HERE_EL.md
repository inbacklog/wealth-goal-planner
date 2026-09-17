# Ανέβασμα στο GitHub — χωρίς κώδικα ή εγκαταστάσεις

## 1. Αποσυμπίεση
Κάνε Extract / Εξαγωγή του ZIP και άνοιξε τον φάκελο `wealth-goal-planner`.
Θα δεις το `index.html`, τα `styles.css`, `app.js`, `engine.js`, τον φάκελο `assets` και τα υπόλοιπα αρχεία.

## 2. Ανέβασμα των αρχείων
Άνοιξε: https://github.com/inbacklog/wealth-goal-planner

Σε άδειο repository, πάτησε **uploading an existing file**.
Αν υπάρχει ήδη περιεχόμενο: **Add file → Upload files**.

Σύρε μέσα στη σελίδα **όλα τα περιεχόμενα του αποσυμπιεσμένου φακέλου**, μαζί με τους υποφακέλους `assets` και `tests`.
Πάτησε **Commit changes**. Το branch είναι `main`.

**ΠΡΟΣΟΧΗ:** Δεν ανεβάζεις το ZIP και δεν ανεβάζεις έναν εξωτερικό φάκελο που περιέχει όλα τα αρχεία.
Το `index.html` πρέπει να φαίνεται απευθείας στην πρώτη σελίδα του repository:

```text
wealth-goal-planner (το repository)
├── index.html       ← ΕΔΩ, όχι μέσα σε δεύτερο wealth-goal-planner/
├── app.js
├── engine.js
├── styles.css
├── sw.js
├── manifest.webmanifest
├── assets/
└── ...
```

Το κρυφό `.nojekyll` μπορεί να μη φαίνεται στον υπολογιστή σου. Η απλή αυτή δομή λειτουργεί και χωρίς αυτό. Τα αρχεία README και tests δεν επηρεάζουν τη λειτουργία του site.

## 3. Ενεργοποίηση GitHub Pages
Στο repository: **Settings → Pages**.
Στο **Build and deployment**:

- **Source:** Deploy from a branch
- **Branch:** main
- **Folder:** / (root)
- **Save**

Δεν χρειάζεται να επιλέξεις custom GitHub Actions workflow, ούτε να εγκαταστήσεις Node/Python.

## 4. Άνοιγμα της εφαρμογής
Όταν ολοκληρωθεί η δημοσίευση, άνοιξε:

**https://inbacklog.github.io/wealth-goal-planner/**

Το URL του repository (`github.com/...`) δείχνει τον κώδικα.
Το URL της εφαρμογής (`inbacklog.github.io/...`) είναι αυτό που στέλνεις στην αδερφή σου.

Η δημοσίευση δεν είναι στιγμιαία. Δες την ένδειξη στο Settings → Pages ή το αποτέλεσμα του workflow στο Actions.
Αν εμφανίζεται 404, επιβεβαίωσε ότι το index.html είναι στη ρίζα και ότι το deployment έχει ολοκληρωθεί.

## 5. Στείλε ένα συγκεκριμένο σενάριο
Άλλαξε ποσά και παραδοχές μέσα στην εφαρμογή. Πάτησε **Μοιράσου το πλάνο → Αντιγραφή συνδέσμου**.
Η αδερφή σου θα ανοίξει το ίδιο σενάριο και μπορεί να αλλάξει τα ποσά μόνη της.
Ο σύνδεσμος περιέχει τα ποσά: όποιος τον έχει μπορεί να τα δει.

## 6. Στο κινητό σαν εφαρμογή
**Android / Chrome:** μενού ⋮ → Εγκατάσταση εφαρμογής ή Προσθήκη στην αρχική οθόνη.
**iPhone / Safari:** Κοινοποίηση → Προσθήκη στην οθόνη Αφετηρίας.
Υπάρχει και κουμπί **Στο κινητό σου** με οδηγίες μέσα στην εφαρμογή.

Η offline χρήση χρειάζεται πρώτα επιτυχημένη online φόρτωση και αποθήκευση από τον browser. Η εγκατάσταση/προτροπή διαφέρει ανά browser. Η βασική εφαρμογή λειτουργεί και χωρίς εγκατάσταση.

## Καφές
Το κάτω δεξιά εικονίδιο ανοίγει προαιρετική υποστήριξη προς:
https://buymeacoffee.com/inbacklog
Δεν χρειάζονται API keys ή άλλες ρυθμίσεις.

## Πριν τη στείλεις
Άνοιξε το δημοσιευμένο link από τον υπολογιστή και το κινητό σου.
Δοκίμασε αλλαγή ποσών, κοινοποίηση και το κουμπί καφέ.
Μετά από online χρήση, βάλε το κινητό offline και άνοιξε ξανά την εφαρμογή για να ελέγξεις την αποθήκευση στο δικό σου browser.

## Μελλοντικές ενημερώσεις
Αντικατάστησε τα αλλαγμένα αρχεία και κάνε commit στο main.
Επειδή υπάρχει offline cache, **αύξησε και το `VERSION` στην αρχή του `sw.js`**, π.χ. `1.0.0` → `1.0.1`.
Για να ενεργοποιηθεί η νέα έκδοση, κλείσε όλες τις ανοιχτές καρτέλες/παράθυρα της εφαρμογής και ξανάνοιξέ την online.
Αν η cache επιμένει, καθάρισε τα δεδομένα του συγκεκριμένου site — αυτό διαγράφει και τα τοπικά αποθηκευμένα σενάρια.

## Επίσημες οδηγίες
GitHub file upload: https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
PWA installation: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
