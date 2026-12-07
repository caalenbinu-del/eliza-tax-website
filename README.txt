ELIZA TAX AND ACCOUNTING SERVICES - WEBSITE PROJECT

Folder Structure:
- index.html        (Home page: hero, services overview, profile switcher & table, 360+ 5-star review box & auto-cycling reviews, tax updates & tips, office/map strip)
- services.html     (Services list with interactive category filter and complete directory)
- about.html        (About the firm, four pillars, and office/team photo slider and lightbox)
- careers.html      (Careers page: culture, pillars, potential roles, 4-step process, and application form with live preview)
- contact.html      (Inquiry/consultation booking form + address, hours, map & social links)
- style.css         (Single stylesheet for layout, typography, colors, and responsive rules)
- script.js         (Menu toggle, profile switcher, auto-cycling reviews, update cycler, service filter, gallery slider/lightbox, form checks, and career preview)
- images/
    - image_099709.png
    - Office1.jpg
    - Office2.png
    - Office3.jpg
    - Office4.png
    - Team.jpg

How Form Submission Works:
By default, contact.html and careers.html use action="mailto:binuthomastk@gmail.com". If you want submissions to go to a Google Form instead:
1. Create a Google Form with matching fields.
2. Get the form URL or action endpoint in Google Forms.
3. Update the action attribute on the <form> element in contact.html or careers.html to your Google Form URL.
Note: Client-side preview on careers.html cannot handle secure backend storage, malware scanning, or automated recruitment emails until connected to a server/backend.