MORI MEDICAL CENTRE WEBSITE – STARTER VERSION

CONTENTS
- index.html: website homepage and page sections
- styles.css: navy, white and gold responsive design
- script.js: mobile navigation and WhatsApp enquiry form

PREVIEW
1. Extract the ZIP file.
2. Open index.html in a browser to preview the site.
3. Internet access is needed for the optional Google Fonts.

IMPORTANT CUSTOMISATION
1. Replace the temporary circular "M" logo in index.html with Mori's official logo.
   Create an assets folder, upload the logo as mori-logo.png, then replace:
   <span class="logo-placeholder">M</span>
   with:
   <img class="brand-logo" src="assets/mori-logo.png" alt="Mori Medical Centre logo">
   Add this CSS:
   .brand-logo { width: 52px; height: 52px; object-fit: contain; }

2. Confirm phone numbers, email, address, services and all public claims before launch.
3. The contact form currently opens WhatsApp. It does not store submissions in a database.
4. Patient portal and online payment sections are placeholders, not working services.
   Do not collect or publish real patient health information in this starter website.
5. Before adding real patient accounts, medical records or payment processing, build and
   test a secure backend, privacy controls, backups and regulatory compliance.

PUBLISHING
You can publish the static website using GitHub Pages or Cloudflare Pages. A free
provider subdomain can be used initially; a custom domain can be purchased later.
