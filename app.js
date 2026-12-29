
const express = require("express");
const getEmployee = require("./employee");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

// Home
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// About
app.get("/about", (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>About | White & Box</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <nav>
            <h2>WHITE <span>& BOX</span></h2>
            <div>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/employees">Employees</a>
                <a href="/contact">Contact</a>
            </div>
        </nav>
        <header>
            <p class="tag">ABOUT OUR COMPANY</p>
            <h1>About <span>White & Box</span></h1>
            <p>We focus on technology, innovation and development.</p>
        </header>
        <section>
            <h2>Who We Are</h2>
            <div class="employee-card">
                <h3>White & Box</h3>
                <p>We create technology solutions and develop innovative digital experiences.</p>
            </div>
        </section>
        <footer>© 2026 White & Box</footer>
    </body>
    </html>
    `);
});

// Employees
app.get("/employees", (req, res) => {
    const employee = getEmployee();

    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Employees | White & Box</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <nav>
            <h2>WHITE <span>& BOX</span></h2>
            <div>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/employees">Employees</a>
                <a href="/contact">Contact</a>
            </div>
        </nav>
        <header>
            <p class="tag">OUR TEAM</p>
            <h1>Employee <span>Details</span></h1>
            <p>Meet our team members.</p>
        </header>
        <section>
            <h2>Employee Information</h2>
            <div class="employee-card">
                <div class="avatar">${employee.name.charAt(0)}</div>
                <h3>${employee.name}</h3>
                <p>Employee ID: ${employee.id}</p>
                <p>Department: ${employee.department}</p>
                <p>Company: ${employee.company}</p>
            </div>
        </section>
        <footer>© 2026 White & Box</footer>
    </body>
    </html>
    `);
});

// Contact
app.get("/contact", (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Contact | White & Box</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <nav>
            <h2>WHITE <span>& BOX</span></h2>
            <div>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/employees">Employees</a>
                <a href="/contact">Contact</a>
            </div>
        </nav>
        <header>
            <p class="tag">GET IN TOUCH</p>
            <h1>Contact <span>Us</span></h1>
            <p>We would love to hear from you.</p>
        </header>
        <section>
            <h2>Contact Information</h2>
            <div class="employee-card">
                <h3>White & Box</h3>
                <p>Email: info@whiteandbox.com</p>
                <p>Website: White & Box</p>
            </div>
        </section>
        <footer>© 2026 White & Box</footer>
    </body>
    </html>
    `);
});

// POST Employee
app.post("/employees", (req, res) => {
    res.json({
        message: "Employee data received successfully",
        employee: req.body
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
