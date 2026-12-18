
$(document).ready(function () {

    // BOOKING VARIABLES
    let selectedPrice = 0;
    let quantity = 1;
    let discount = false;
    let selectedEvent = "";

    let activeCategory = "all";

    // CATEGORY FILTERING + LIVE SEARCH
    function filterEvents() {

        let searchText = $("#search").val().toLowerCase();
        let visibleCount = 0;

        $(".event-card").each(function () {

            let category = $(this).data("category");
            let eventName = $(this).find("h3").first().text().toLowerCase();

            let categoryMatch =
                activeCategory === "all" ||
                category === activeCategory;

            let searchMatch = eventName.includes(searchText);

            if (categoryMatch && searchMatch) {

                $(this).stop(true, true).fadeIn(300);
                visibleCount++;

            } else {

                $(this).stop(true, true).fadeOut(300);

            }

        });

        if (visibleCount === 0) {
            $("#noEvents").fadeIn();
        } else {
            $("#noEvents").hide();
        }
    }

    // CATEGORY BUTTONS
    $(".tabs button").click(function () {

        $(".tabs button").removeClass("active");

        $(this).addClass("active");

        activeCategory = $(this).data("category");

        filterEvents();

    });

    // LIVE SEARCH
    $("#search").on("keyup", function () {

        filterEvents();

    });

    // EVENT DETAILS
    $(".details-btn").click(function () {

        $(this).next(".details").slideToggle(400);

    });

    // FAQ ACCORDION
    $(".question").click(function () {

        let answer = $(this).next(".answer");

        $(".answer").not(answer).slideUp(400);

        answer.slideToggle(400);

    });

    // BOOK NOW
    $(".book-btn").click(function () {

        selectedEvent = $(this).data("name");

        selectedPrice = Number($(this).data("price"));

        quantity = 1;

        discount = false;

        $("#eventName").text(selectedEvent);

        $("#ticketPrice").text(selectedPrice);

        $("#quantity").text(quantity);

        $("#promo").val("");

        $("#promoMessage").text("");

        $("#success").hide();

        updateTotal();

        // SCROLL TO BOOKING
        $("html, body").animate({
            scrollTop: $("#booking").offset().top
        }, 700);

    });

    // UPDATE TOTAL
    function updateTotal() {

        let subtotal = selectedPrice * quantity;

        let total = subtotal;

        if (discount) {

            total = subtotal - (subtotal * 20 / 100);

        }

        $("#subtotal").text(subtotal);

        $("#total").text(total);

        $("#quantity").text(quantity);

    }

    // INCREMENT
    $("#plus").click(function () {

        if (selectedPrice === 0) {
            alert("Please select an event first!");
            return;
        }

        quantity++;

        updateTotal();

    });

    // DECREMENT
    $("#minus").click(function () {

        if (quantity > 1) {

            quantity--;

            updateTotal();

        }

    });

    // PROMO CODE
    $("#apply").click(function () {

        let promoCode = $("#promo").val().trim().toUpperCase();

        if (selectedPrice === 0) {

            $("#promoMessage").css("color", "red")
                .text("Please select an event first!");

            return;

        }

        if (promoCode === "APTECH20") {

            discount = true;

            $("#promoMessage")
                .css("color", "green")
                .text("20% Discount Applied Successfully!");

            updateTotal();

        } else {

            discount = false;

            $("#promoMessage")
                .css("color", "red")
                .text("Invalid Promo Code!");

            updateTotal();

        }

    });

    // CONFIRM BOOKING
    $("#confirm").click(function () {

        let name = $("#username").val().trim();

        let email = $("#email").val().trim();

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (selectedPrice === 0) {

            alert("Please select an event first!");

        }

        else if (name === "") {

            alert("Please enter your name!");

        }

        else if (!emailPattern.test(email)) {

            alert("Please enter a valid email!");

        }

        else {

            $("#success").hide().text(
                "Booking Confirmed Successfully! Thank you, " + name +
                ". Your event is " + selectedEvent + "."
            ).slideDown(600);

        }

    });

});
