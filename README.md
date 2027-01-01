# Connected World Recruiting website

A plain HTML site with no build step. Open `index.html` in a browser to see it.

- `index.html`: all the words on the page
- `styles.css`: fonts, colors and layout
- `script.js`: the contact form, the phone menu and the ringing telephone
- `404.html`: shown when an address doesn't exist
- `assets/`: photo, fonts, tab icon and link preview image
- `logo-pack/`: the logo as SVG and PNG, with ready-made pictures for LinkedIn, social and email

## Change the photo
Replace `assets/susan-kaminsky.jpg` with a file of the same name. It should be 3:2 and at least 1300 pixels wide.

## Connect the contact form
The form needs a service that accepts form posts and emails them on (Formspree, for example).
Create a form there that delivers to susan@cwr-us.com, then paste its address into
`data-endpoint=""` on the `<form>` line in `index.html`.
Until then, the button opens the visitor's own email app with the message filled in.

## Address
The page expects to live at https://cwr-us.com/. If that changes, update the address in
`index.html`, `robots.txt` and `sitemap.xml`.
