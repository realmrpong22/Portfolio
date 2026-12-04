// Shipped titles: clicking a game icon opens its panel; one open at a time.
(function () {
  var tabs = document.querySelectorAll('.title-tab');
  function closeAll() {
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].setAttribute('aria-expanded', 'false');
      var panel = document.getElementById(tabs[i].getAttribute('aria-controls'));
      if (panel) panel.hidden = true;
    }
  }
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener('click', function () {
      var wasOpen = this.getAttribute('aria-expanded') === 'true';
      closeAll();
      if (!wasOpen) {
        this.setAttribute('aria-expanded', 'true');
        var panel = document.getElementById(this.getAttribute('aria-controls'));
        if (panel) panel.hidden = false;
      }
    });
  }
})();
