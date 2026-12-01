ELIZA TAX AND ACCOUNTING SERVICES - WEBSITE PROJECT

Folder Structure:
- index.html        (Home page)
- services.html     (Services list with category filter)
- about.html        (About the firm + office/team photo slider and lightbox)
- contact.html      (Inquiry/consultation booking form + address, hours, map & social links)
- style.css         (Single stylesheet for layout, typography, colors, and responsive rules)
- script.js         (Menu toggle, service filter, gallery slider/lightbox, and form check)
- images/
    - image_099709.png
    - Office1.jpg
    - Office2.png
    - Office3.jpg
    - Office4.png
    - Team.jpg

How Form Submission Works:
By default, contact.html uses action="mailto:binuthomastk@gmail.com". If you want submissions to go to a Google Form instead:
1. Create a Google Form with matching fields (Name, Email, Phone, Service Needed, Message).
2. Click Send -> Link icon to get the form URL, or inspect the form action URL in Google Forms.
3. Update the action attribute on <form id="contactForm"> in contact.html to your Google Form URL.