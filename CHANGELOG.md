# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [4.0.3] - 2026-12-04
### Fixed
- About the product: the player shows the final About-the-Product video of Sprint 4, with its duration (1:56), its chapters and a subtitle that describes it.
- The deployment to GitHub Pages builds the site in one job and deploys it in another, so the deploy step finds the uploaded artifact.

## [4.0.2] - 2026-12-04
### Fixed
- Our Team: the player and the YouTube link show the final About-the-Team video of Sprint 4, with the testimonies of the five members.

## [4.0.1] - 2026-12-04
### Removed
- Enterprise plan: the "Multi-site management" and "Advanced KPI analytics" features, which the product does not offer; the plan keeps all the Standard Lab features and unlimited IoT devices and users.

## [4.0.0] - 2026-12-04
Final release of the website for the TB2 delivery; the version follows the one required for the final deliverable.
### Added
- Andre Quispe in the team section, with his photo and profile in English and Spanish; the former members stay in the section.

## [2.4.2] - 2026-12-01
### Fixed
- The segment buttons, the sign-in link and the plan buttons open the Web Application at `https://doofplus-webapp-open.web.app`, where version 3.0.0 is deployed.

## [2.4.1] - 2026-12-01
### Fixed
- The Developers column of the footer links to the Swagger UI of the RESTful API deployed at `doofplus-platform-api.onrender.com`; the previous URL no longer answers.

## [2.4.0] - 2026-12-01
### Added
- Plans: a "Choose" button on each plan opens the registration of the Web Application with that plan and the billing cycle chosen in the toggle (monthly or annual).
- Footer: Developers column with the documentation of the RESTful API (Swagger UI) and its repository.

## [2.3.0] - 2026-11-15
### Added
- About-the-Product and About-the-Team videos in their players (US49).
- Link back to the website on the terms and privacy pages.
- 404 page.
### Fixed
- Team role labels match the published team.

## [2.2.0] - 2026-11-09
### Added
- Alisee Torres in the Our Team section, with her photo and her description in English and Spanish.
### Changed
- The header and the footer of every page are shared through partials.
- The site is served as static files from `public/`, without npm (Live Server or `python -m http.server`).
- Component files, scripts and cursor paths renamed for consistency; team photos use the `team-member-<name>.jpg` naming.
- CONTRIBUTING.md uses the `doofplus-website` repository name in its title.
### Fixed
- GitHub link of the footer points to the IngesCompany organization.
### Removed
- Unused styles of the former contact form and section.
- `robots.txt`, `.nojekyll` and the boilerplate 404 page.

## [2.1.1] - 2026-11-01
### Fixed
- GitHub link of the footer and published site URL of the README point to the IngesCompany organization.

## [2.1.0] - 2026-10-31
### Fixed
- Update Footer section with contact info
### Added
- "Call-to-action" section to the frontend application
### Remove
- "Contact" section

## [2.0.0] - 2026-10-10
### Fixed
- Update Hero section according to the required design
- Update Services and section Features according to the required design
- Update Plans and Features section according to the required design
- Update About Us section according to the required design
### Added
- Firebase project alias in `.firebaserc`; the deploy cache `.firebase/` is ignored.

## [1.0.0] - 2026-05-09
### Added
- Initial release of the DoofPlus Landing Page.
- "Hero" section with the main value proposition and getting-started CTA.
- "Services and Features" section detailing modules like Real-Time IoT Monitoring and Digital Batch Management.
- "Plans and Pricing" section with monthly/annual toggle (Standard Lab and Enterprise).
- "About Us" section containing the startup description and founding team profiles.
- Interactive accordion-style "Frequently Asked Questions (FAQ)" section.