
var searchInput = document.getElementById("search-input");
var noResults = document.getElementById("no-results");
var allCards = document.querySelectorAll(".place-card");
var filterButtons = document.querySelectorAll(".filter-button");
//filterButtons will now have an array of all the buttons with the class "filter-button"

// Keep track of the currently selected category
var activeCategory = "All";

// ==========================================================================
// Filter Cards Function
// Loops through all the existing HTML cards and shows or hides each one
// based on the search text and the active category filter
// ==========================================================================
function filterCards() {
    // Clean the search text by removing extra spaces using .trim()
    var searchText = searchInput.value.trim().toLowerCase();
    var visibleCount = 0;

    // Loop through every card that exists in the HTML
    for (var i = 0; i < allCards.length; i++) {
        var card = allCards[i];

        // Read the place name from the h3 element inside this card
        var cardName = card.querySelector("h3").textContent.toLowerCase();

        // Read the category from the card-category paragraph inside this card
        var cardCategory = card.querySelector(".card-category").textContent;

        // Check if the card matches the selected category
        var matchesCategory = (activeCategory === "All") || (cardCategory === activeCategory);

        // Check if the place name matches the search text using .match()
        var matchesSearch = false;
        if (searchText === "" || cardName.match(searchText)) {
            matchesSearch = true;
        }

        // Show the card if it matches both, hide it if it does not
        if (matchesCategory && matchesSearch) {
            card.style.display = "block";
            visibleCount = visibleCount + 1;
        }
        else {
            card.style.display = "none";
        }
    }

    // Show or hide the "no results" message
    if (visibleCount === 0) {
        noResults.style.display = "block";
    }
    else {
        noResults.style.display = "none";
    }
}




// ==========================================================================
// Category Filter Functionality
// Attaches click event listeners to all filter buttons
// ==========================================================================
for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {

        // Remove the active class from all filter buttons
        for (var j = 0; j < filterButtons.length; j++) {
            filterButtons[j].className = "filter-button";
        }

        // Add the active class to the clicked button
        this.className = "filter-button active";

        // Update the active category and run the filter
        activeCategory = this.textContent.trim();
        filterCards();
    });
}
