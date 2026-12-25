# Africazon Logistics

**International freight forwarding and logistics · Tangier, Morocco**

[Company profile (PDF, 64 MB)](assets/company/introduction.pdf) · [Local setup](#local-setup) · [Netlify deployment](#netlify-deployment) · [Release checklist](#release-checklist)

This repository contains the multilingual Africazon Logistics website. Visitors can compare shipping options across 12 corridors, explore seven freight services and prepare a quote request in English, French or Spanish.

![Africazon Logistics company profile cover](assets/company/page-01.jpg)

## Explore the site

| Page | What visitors can do |
| --- | --- |
| [Home](index.html) | Browse logistics solutions and open the quote form. |
| [About Us](about.html) | Learn about the company, its mission and its values. |
| [Services](services.html) | Compare seven services, browse the interactive company profile and download the original PDF. |
| [Our Network](network.html) | Choose a destination and see the available transport options from Morocco. |
| [Contact](contact.html) | Find the Tangier office, check local time and opening hours, or request a quote. |

## Local setup

The site uses HTML, CSS and vanilla JavaScript. There is no package installation or build step. With Python 3 installed, run these commands from a terminal.

```sh
git clone https://github.com/iielwafi/africazon.git
cd africazon
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:8000/). On Windows, use `py` in place of `python` if needed. Press Ctrl+C to stop the server.

## Netlify deployment

1. In Netlify, import the GitHub repository `iielwafi/africazon`.
2. Choose `main` as the production branch. Leave the base directory and build command empty, and set the publish directory to `.`.
3. Deploy and review the generated Netlify URL using the checklist below.
4. Connect `africazonlogistics.com` after the preview is approved. Preserve the existing email DNS records.

Once continuous deployment is enabled, pushes to the production branch trigger a new deployment. See [Netlify’s repository deployment guide](https://docs.netlify.com/start/quickstarts/deploy-from-repository/).

## Maintenance guide

| Change | Files to review |
| --- | --- |
| Shared navigation, footer and quote form | [site.js](assets/site.js), [style.css](assets/style.css) |
| Languages and labels | [i18n.js](assets/i18n.js), [i18n-index.js](assets/i18n-index.js), [i18n-pages.js](assets/i18n-pages.js), [es-site.js](assets/es-site.js), [es-index.js](assets/es-index.js) |
| Corridors and destination photographs | [journey.js](assets/journey.js), [journey.css](assets/journey.css), [destinations](assets/destinations/) |
| Services and interactive book | [services-preview.js](assets/services-preview.js), [services-preview.css](assets/services-preview.css), [company files](assets/company/) |
| Contact information and quote delivery | [contact.html](contact.html), [contact.js](assets/contact.js), [quote-mail.js](assets/quote-mail.js), [pages.js](assets/pages.js) |

The two files named `services-preview` are used by the production Services page. Keep them in the deployment. When replacing the 21-page company profile, update both the PDF and the numbered JPEGs. Adjust the page sequence in the Services script if the page count changes.

Quote requests use external services, including Google Apps Script and WhatsApp. Review the configured recipients and data handling before launch. Keep credentials out of browser code and use test data when verifying delivery.

## Release checklist

- [ ] Visit all five pages on desktop and mobile, then switch between EN, FR and ES.
- [ ] Check the service gallery, destination selector, automatic transitions and reduced-motion settings.
- [ ] Open the company profile, turn pages and verify the PDF download.
- [ ] Check the quote dialog, required fields and close button. Confirm delivery separately with an authorized test recipient.
- [ ] Verify the office map, telephone, WhatsApp and email links.
- [ ] Check the browser console and network panel for missing assets.

## License

See the [MIT license](LICENSE). Check rights separately before reusing company branding, the company profile or third-party photography.
