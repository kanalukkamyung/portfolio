/* Presentation only: preserve the helper's text and wrap the minimum in muted ink.
   No quantities, status rules, or stock-bar widths are calculated here. */
(function () {
  'use strict';

  document.querySelectorAll('.items-stock-badges .stock-qty').forEach(function (cell) {
    if (cell.querySelector('.stock-minimum')) return;

    var text = cell.textContent;
    var separator = text.indexOf('/');
    if (separator < 0) return;

    var minimum = document.createElement('span');
    minimum.className = 'stock-minimum';
    minimum.textContent = text.slice(separator);
    cell.textContent = text.slice(0, separator);
    cell.appendChild(minimum);
  });
}());
