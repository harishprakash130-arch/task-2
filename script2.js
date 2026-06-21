/* ============================================================
   🎬 MOVIE TICKET BOOKING SYSTEM
   ------------------------------------------------------------


/* ---------------- 1. MOVIE DATA (Arrays + Objects) ---------------- */

const movie1 = { id: 1, title: "Inception", price: 250, language: "English", seatsAvailable: 5 };
const movie2 = { id: 2, title: "Dangal", price: 180, language: "Hindi", seatsAvailable: 3 };
const movie3 = { id: 3, title: "Vikram", price: 220, language: "Tamil", seatsAvailable: 0 };

const movieList = [movie1, movie2, movie3];

/* ---------------- 2. DISPLAY MOVIE LIST (Template Strings) ---------------- */
const movieMenu =
  `===== 🎬 NOW SHOWING =====\n` +
  `${movieList[0].id}. ${movieList[0].title} (${movieList[0].language}) - ₹${movieList[0].price} | Seats left: ${movieList[0].seatsAvailable}\n` +
  `${movieList[1].id}. ${movieList[1].title} (${movieList[1].language}) - ₹${movieList[1].price} | Seats left: ${movieList[1].seatsAvailable}\n` +
  `${movieList[2].id}. ${movieList[2].title} (${movieList[2].language}) - ₹${movieList[2].price} | Seats left: ${movieList[2].seatsAvailable}`;

console.log(movieMenu);
alert(movieMenu);

/* ---------------- 3. USER SELECTS A MOVIE (prompt) ---------------- */

const choiceInput = prompt(`Enter Movie ID to book (1-3):`, "1");
const choiceId = Number(choiceInput);

const selectedMovie =
  choiceId === movieList[0].id ? movieList[0] :
  choiceId === movieList[1].id ? movieList[1] :
  choiceId === movieList[2].id ? movieList[2] :
  null;
const selectedTitle = selectedMovie !== null ? selectedMovie.title : "INVALID SELECTION";

console.log(`You selected: ${selectedTitle}`);

/* ---------------- 4. CHECK SEAT AVAILABILITY (Ternary + Logical Operators) ---------------- */
const seatsLeft = selectedMovie !== null ? selectedMovie.seatsAvailable : 0;

const isAvailable = selectedMovie !== null && seatsLeft > 0;

const availabilityMessage = isAvailable
  ? `✅ Seats available for "${selectedTitle}". Remaining: ${seatsLeft}`
  : `❌ Sorry, "${selectedTitle}" is either invalid or SOLD OUT.`;

console.log(availabilityMessage);
alert(availabilityMessage);

/* ---------------- 5. ASK NUMBER OF TICKETS (prompt + relational operators) ---------------- */
const ticketInput = prompt(`How many tickets would you like to book?`, "1");
const requestedTickets = Number(ticketInput);

// Validate using relational + logical operators, resolved via ternary
const isValidRequest =
  isAvailable &&
  requestedTickets > 0 &&
  requestedTickets <= seatsLeft;

const finalTickets = isValidRequest ? requestedTickets : 0;

/* ---------------- 6. PRICE CALCULATION (Arithmetic Operators) ---------------- */

const basePricePerTicket = selectedMovie !== null ? selectedMovie.price : 0;

const subTotal = finalTickets * basePricePerTicket;

const convenienceFee = isValidRequest ? subTotal * 0.05 : 0;

const gst = isValidRequest ? (subTotal + convenienceFee) * 0.18 : 0;

const grandTotal = subTotal + convenienceFee + gst;

/* ---------------- 7. SEAT NUMBER ASSIGNMENT (Arrays, no loop) ---------------- */

const seatPool = ["A1", "A2", "A3", "A4", "A5"];

const seat1 = finalTickets >= 1 ? seatPool[0] : "-";
const seat2 = finalTickets >= 2 ? seatPool[1] : "-";
const seat3 = finalTickets >= 3 ? seatPool[2] : "-";
const seat4 = finalTickets >= 4 ? seatPool[3] : "-";
const seat5 = finalTickets >= 5 ? seatPool[4] : "-";

const assignedSeats = `${seat1}, ${seat2}, ${seat3}, ${seat4}, ${seat5}`;

/* ---------------- 8. UPDATE SEAT COUNT (Assignment Operators) ---------------- */

// Only deduct seats if booking was valid; otherwise subtract 0 (ternary)
selectedMovie !== null
  ? (selectedMovie.seatsAvailable -= isValidRequest ? finalTickets : 0)
  : null;

/* ---------------- 9. GENERATE BOOKING ID (Arithmetic + Template String) ---------------- */

const bookingId = `BKG-${selectedMovie !== null ? selectedMovie.id : 0}${Date.now()}`.slice(0, 12);

/* ---------------- 10. FINAL TICKET RECEIPT (Template Strings) ---------------- */
const receipt = isValidRequest
  ? `\n========== 🎟️ BOOKING CONFIRMATION ==========\n` +
    `Booking ID     : ${bookingId}\n` +
    `Movie          : ${selectedTitle} (${selectedMovie.language})\n` +
    `Tickets Booked : ${finalTickets}\n` +
    `Seats          : ${assignedSeats}\n` +
    `Price/Ticket   : ₹${basePricePerTicket}\n` +
    `Sub Total      : ₹${subTotal.toFixed(2)}\n` +
    `Convenience Fee: ₹${convenienceFee.toFixed(2)}\n` +
    `GST (18%)      : ₹${gst.toFixed(2)}\n` +
    `-----------------------------------------------\n` +
    `GRAND TOTAL    : ₹${grandTotal.toFixed(2)}\n` +
    `Seats Left Now : ${selectedMovie.seatsAvailable}\n` +
    `===============================================`
  : `\n❌ BOOKING FAILED.\n` +
    `Reason: ${selectedMovie === null
      ? "Invalid movie selection."
      : seatsLeft <= 0
        ? "Movie is sold out."
        : "Requested tickets exceed available seats."}`;

console.log(receipt);
alert(receipt);

/* ---------------- 11. PAYMENT CONFIRMATION (confirm dialog + Ternary) ---------------- */
const wantsToPay = isValidRequest ? confirm(`Confirm payment of ₹${grandTotal.toFixed(2)} for ${finalTickets} ticket(s)?`) : false;

const paymentStatus = wantsToPay
  ? `✅ Payment Successful! Enjoy "${selectedTitle}" 🍿`
  : isValidRequest
    ? `⚠️ Payment cancelled by user. Seats released.`
    : `🚫 No payment required — booking was not valid.`;

console.log(paymentStatus);
alert(paymentStatus);


/* ---------------- 12. ROLLBACK SEATS IF PAYMENT CANCELLED (Assignment Operator) ---------------- */
selectedMovie !== null && isValidRequest && !wantsToPay
  ? (selectedMovie.seatsAvailable += finalTickets)
  : null;


/* ---------------- 13. FINAL SUMMARY LOG (Console + Template String) ---------------- */

console.log(`\n===== 📊 SYSTEM STATE AFTER TRANSACTION =====`);
console.log(`${movieList[0].title}: ${movieList[0].seatsAvailable} seats left`);
console.log(`${movieList[1].title}: ${movieList[1].seatsAvailable} seats left`);
console.log(`${movieList[2].title}: ${movieList[2].seatsAvailable} seats left`);
console.log(`==============================================`);