# Tip calculator app

My solution to the Tip calculator app challenge on [Frontend Mentor](https://www.frontendmentor.io/challenges).

## Screenshots

| Desktop                                    | Mobile                                   |
| ------------------------------------------ | ---------------------------------------- |
| ![Desktop view](./screenshots/desktop.png) | ![Mobile view](./screenshots/mobile.png) |

**Error state:** entering 0 as the number of people shows a message and keeps the amounts at $0.00.

<img src="./screenshots/error-state.png" alt="Error state when the number of people is 0" width="500">

## About the project

A small app that splits a bill and the tip between a group of people. You enter the bill, pick a tip (or type your own), add the number of people, and it shows the tip and total each person pays. The results update as you type, and the Reset button clears everything.

## Built with

- HTML, CSS and vanilla JavaScript
- CSS Grid and Flexbox
- Mobile-first layout
- Space Mono font from Google Fonts

## How it works

- The tip buttons are real radio buttons styled to look like buttons, so they work with the keyboard too.
- The inputs only accept numbers, and the results only show once the bill, tip and number of people are all valid.
- Typing a custom tip un-selects the buttons, and picking a button clears the custom box.
- Amounts are rounded to whole cents.

**A note on rounding:** the design shows $4.27 for the sample, but the exact tip is $4.2765, so I round it to $4.28. The total is $32.79, the same as the design.

## What I learned

- How to style radio buttons as buttons without losing keyboard support.
- How to clean and check input while the user types.
- How to stop a CSS Grid from growing wider than the screen by using `minmax(0, 1fr)`.

## Run it locally

Open `index.html` with the Live Server extension in VS Code. There is no build step.

## Author

Yasmin Sherefa
