# LinkGrizz public website

A standalone, responsive HTML/CSS/JavaScript marketing site for LinkGrizz, a product of Xponent99. The SaaS application and this site are separate. No build step, dependencies, database, PHP runtime or secrets are required; the static files can be deployed to an Apache/PHP or Nginx hosting account.

## Local preview

Run `python -m http.server 8080` from the repository root, then visit `http://localhost:8080`. All pages are normal HTML files and internal URLs are relative.

## Pages

Home, Features & Roadmap, WhatsApp Integration, Pricing, About, Contact, Privacy Policy, Terms of Service, Data Deletion Instructions. The contact form opens the visitor's email client. It does not submit information to a backend or silently store leads. The product illustrations are HTML/CSS mock-ups; they contain only fictional data.

## Before deployment / Meta review

1. Confirm that **support@xponent99.com** is monitored and handles privacy and deletion requests.
2. Replace temporary text mark (L) in the shared page headers and favicon with the official LinkGrizz logo. The actual app screenshots can be added to the appropriate pages after removing personal emails, identifiers, credentials and private customer data.
3. Update feature statuses only after confirming them against the real product. No claim of Meta approval, partnership or commercial readiness is made.
4. Review the privacy, terms and data-deletion pages against the actual implementation and approve final text with the business/legal owner. Confirm operator legal details, data categories, hosting/processors, security, retention, deletion and request response procedures. Remove the draft notices and add effective dates only after approval.
5. Configure actual SaaS login/signup URLs in `assets/site.js` when live; for now, use the early-access contact page.
6. Deploy repository files (except README and Git metadata) into the document root for `linkgrizz.xponent99.com` and enable a valid HTTPS certificate. Confirm the homepage and all nine pages are publicly reachable without sign-in, and that mailto requests reach the monitored inbox. If hosting is configured with PHP, standard HTML files work unchanged.
7. In Meta Developer app settings, use the actual HTTPS URLs after deployment: homepage `https://linkgrizz.xponent99.com/`, privacy `https://linkgrizz.xponent99.com/privacy.html`, deletion instructions `https://linkgrizz.xponent99.com/data-deletion.html`, support `https://linkgrizz.xponent99.com/contact.html`. Confirm exact current settings and whether a data-deletion callback is required. Human-readable instructions do not substitute for a callback where required.
8. Meta App Review, business verification and Tech Provider access verification are separate from website deployment. Provide a real app screencast, test access and truthful permission-use explanation as requested by Meta. The site does not guarantee approval.

## Maintenance

The website uses a navy/orange visual theme from the supplied LinkGrizz screenshots, with a temporary original wordmark. Edit page HTML directly; global styles are in `assets/style.css` and behavior/contact configuration in `assets/site.js`. Replace the visual previews with sanitized production screenshots when available. Update `sitemap.xml` for new pages. The public repository must not contain customer data, access tokens or credentials.
