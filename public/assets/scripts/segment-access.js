import { API_DOCS_URL, APP_ROUTES, WEB_APP_URL } from './config.js';

/** Billing cycle chosen in the Plans section: monthly or annual. */
let billing = 'monthly';

/**
 * Builds the address of a link to the Web Application. A plan button (data-plan) opens the registration with
 * that plan and the billing cycle chosen in the Plans section already selected.
 * @param {HTMLAnchorElement} link - Link with data-app-segment.
 * @param {boolean} onIndex - Whether the page is the home page.
 */
function setAddress(link, onIndex) {
  const route = APP_ROUTES[link.dataset.appSegment];
  if (!WEB_APP_URL || !route) {
    link.href = onIndex ? '#cta' : 'index.html#cta';
    return;
  }
  const url = new URL(WEB_APP_URL + route);
  if (link.dataset.plan) {
    url.searchParams.set('plan', link.dataset.plan);
    url.searchParams.set('billing', billing);
  }
  link.href = url.toString();
}

/**
 * Access buttons: QA/QC specialists and production supervisors open the sign-in of their own environment in the
 * Web Application, new laboratories open its registration and each plan opens the registration with that plan.
 * The Developers link of the footer opens the documentation of the RESTful API.
 */
export function initializeSegmentAccess() {
  const onIndex = Boolean(document.querySelector('#cta'));
  const update = () => document.querySelectorAll('[data-app-segment]').forEach(link => setAddress(link, onIndex));
  document.addEventListener('billingchange', event => {
    billing = event.detail;
    update();
  });
  document.querySelectorAll('[data-api-docs]').forEach(link => {
    link.href = API_DOCS_URL;
  });
  update();
}
