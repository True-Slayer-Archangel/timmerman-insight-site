/*
  OTHER SITES (the expansion: Fiverr, Etsy, Gumroad, and any site added later)

  Upwork, LinkedIn, Contra, and YouTube are written into each page's footer.
  The sites below are slots: a slot with an empty `url` shows nothing anywhere.
  When a profile or shop goes live, paste its address between the quotes and
  the link appears in every page's footer (under Contact, above Email) and in
  the "Also on" line of the homepage's contact section. No page HTML to change.

  To add a site that is not listed, add a line: { name: 'Site name', url: 'https://...' }
  Then bump ?v= on profiles.js in every page, so returning visitors get the new list.
*/
var PROFILE_SLOTS = [
  { name: 'Fiverr', url: '' },          // seller profile, e.g. https://www.fiverr.com/<username>
  { name: 'Etsy shop', url: '' },       // shop opens Dec 28, e.g. https://www.etsy.com/shop/<ShopName>
  { name: 'Gumroad store', url: '' }    // planned for March
];

(function () {
  var live = PROFILE_SLOTS.filter(function (p) { return p.url && /^https:\/\//i.test(p.url.trim()); });
  if (!live.length) return;

  function link(p) {
    var a = document.createElement('a');
    a.href = p.url.trim();
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = p.name;
    return a;
  }

  var lists = document.querySelectorAll('.foot-links ul');
  Array.prototype.forEach.call(lists, function (ul) {
    var email = ul.querySelector('a[href^="mailto:"]');
    var before = email ? email.parentNode : null;
    live.forEach(function (p) {
      var li = document.createElement('li');
      li.appendChild(link(p));
      ul.insertBefore(li, before);
    });
  });

  var also = document.querySelector('[data-profile-slots]');
  if (also) {
    live.forEach(function (p) {
      also.appendChild(document.createTextNode(', '));
      also.appendChild(link(p));
    });
  }
})();
