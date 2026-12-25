# Smart Hospital Data Analytics Dashboard

![Dashboard](screenshot.png.jpeg)

## Project Description
A dashboard that displays hospital operations information: patient numbers,
beds, doctors, waiting times and department load.

## Technologies Used
- HTML, CSS, JavaScript
- Node.js and Express.js
- Chart.js (loaded from a CDN, so charts need an internet connection)

## Features
- Total, admitted and discharged patient counts
- Available beds and bed occupancy
- Doctor availability
- Patient department and waiting time charts
- ICU and ambulance status (sample values)
- Emergency alert button (demo: no notification is sent)

## Data Sources
| Data | Source |
|------|--------|
| Overview cards, available beds | Backend API (sample data in `server.js`) |
| Department charts, patient flow | Fixed values in `dashboard.html` |
| ICU and ambulance counts | Fixed values in `dashboard.html` and `script.js` |

## How to Run
1. Install Node.js.
2. In the folder that contains `server.js`, run `npm install express cors`.
3. Start the backend with `node server.js`.
4. Open `index.html` in a browser.

## API Endpoint
`GET http://localhost:5000/api/dashboard`

## Limitations
- Demo project with sample data; not for clinical use.
- No database or login.
