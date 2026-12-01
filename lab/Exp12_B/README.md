Experiment 12(B) - Cookies and Sessions in Express.js
Aim

To implement and understand Cookies and Sessions in a Node.js application using the Express framework.

Requirements

- Node.js 18 or later and npm
- A modern web browser
- Terminal and code editor
- npm packages declared in `package.json`

Technologies Used
Node.js
Express.js
cookie-parser
express-session

Files
cookie-example.js — Demonstrates setting, getting, and deleting cookies.
session-example.js — Demonstrates creating and destroying sessions.
package.json — Project dependencies.

What is Implemented
1. Cookies (cookie-example.js)
GET /set-cookie → Sets a cookie named username with value JohnDoe (expires in 15 minutes).
GET /get-cookie → Retrieves and displays the cookie value.
GET /delete-cookie → Deletes the username cookie.

2. Sessions (session-example.js)
GET / → Starts a session and counts the number of times the page is visited/refreshed.
GET /destroy → Destroys the current session.

How to Run

1. Open a terminal in `lab/Exp12_B`.
2. Install dependencies:

bash
   npm install

3. In one terminal, run the cookie example:
bash
   node cookie-example.js

4. Visit `http://localhost:3000/set-cookie`, then `/get-cookie`, then `/delete-cookie`.

5. Stop the first server with Ctrl+C. In the same folder, run the session example:
bash
   node session-example.js

6. Visit `http://localhost:3000/`, refresh to see the visit counter, then visit `/destroy`.
7. Stop the server with Ctrl+C.

Steps to Perform

1. Run `cookie-example.js` and open `/set-cookie` to create the sample cookie.
2. Open `/get-cookie` and verify the value, then open `/delete-cookie` and check it is cleared.
3. Run `session-example.js`, refresh `/` several times, and observe the visit count increase.
4. Open `/destroy`, then return to `/` and observe a fresh session.

Learning Outcome

Understood the difference between cookies (stored on client-side) and sessions (stored on server-side, tracked via a session ID), and how Express handles both using middleware.
