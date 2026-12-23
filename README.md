# LinkGrizz public website

Static HTML, CSS and JavaScript marketing site for LinkGrizz, a customer engagement and workflow automation product by Xponent99.

## Pages

Home, Platform, Integrations, Pricing, About, Contact, Privacy Policy, Terms of Service and Data Deletion Instructions. The enquiry form opens the visitor's email client.

## Preview

Open `index.html` directly or run `python -m http.server 8080` from the repository root.

## Deployment

The GitHub Actions workflow publishes the website files from `main` to the configured WP-Arena hosting account using explicit FTPS. Store deployment credentials only in GitHub Actions Secrets. The marketing website itself requires no build step, database or backend.

Live website: https://linkgrizz.xponent99.com/
