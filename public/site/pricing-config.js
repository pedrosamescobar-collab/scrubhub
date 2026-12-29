/* ===== EDIT YOUR PRICES HERE =====
   monthly = price per month when billed monthly
   yearly  = total price for a full year (currently 10x monthly = 2 months free)
   After changing, also update these in pricing.html and index.html:
   - the "price" numbers in the "offers" JSON-LD block near the top (used by Google)
   - the starting price in each plan card (search for class="amt"), shown until
     this file loads
   and the "$39/month" in the two description tags at the top of pricing.html. */
window.SCRUBHUB_PRICING = {
  starter:  { monthly: 39,  yearly: 390 },
  pro:      { monthly: 79,  yearly: 790 },
  business: { monthly: 149, yearly: 1490 }
};
