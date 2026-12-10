// For sale / For rent filter — Home page, "Spaces worth coming home to"
const filterButtons = document.querySelectorAll('.filter-button');
const propertyCards = document.querySelectorAll('.properties-grid .property-card');
const emptyMessage = document.getElementById('properties-empty');

filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        const filter = button.dataset.filter;

        // Only one button is pressed at a time
        filterButtons.forEach(function (otherButton) {
            otherButton.setAttribute('aria-pressed', otherButton === button);
        });

        // Show the cards that match, count how many are showing
        let showing = 0;
        propertyCards.forEach(function (card) {
            const matches = card.dataset.status === filter;
            card.hidden = !matches;
            if (matches) {
                showing++;
            }
        });

        // Message when nothing matches (read out by screen readers)
        emptyMessage.hidden = showing > 0;
    });
});
