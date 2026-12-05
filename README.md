# ELEC3-Nodejs-Maravilla

**ELEC 3 - Node.js Activities**

- **Name:** Kent Winsley R. Maravilla
- **Section:** IV-BSIT-C
- **Course:** ELEC 3 - Node.js

## Set 1 - Node.js Activities

| Activity | Description | Folder | Run |
|---|---|---|---|
| N1 | npm and package.json | N1 | `cd set1/n1-setup` → `npm install` → `npm start` |
| N2 | Modular Calculator | N2 | `node set1/n2-calculator/index.js add 12 8` |
| N3 | File Manager using fs and path | N3 | `node set1/n3-file-manager/index.js list` |

## Set 2 - Node.js Activities

| Activity | Description | Folder | Run |
|---|---|---|---|
| N4 | Basic HTTP Server | N4 | `node set2/n4-server/server.js` |
| N5 | REST API and CRUD Operations | N5 | `cd set2/n5-api` → `npm install` → `npm start` |
| N6 | Middleware and API Testing | N6 | `cd set2/n6-middleware` → `npm install` → `npm start` |

## Requirements

- Node.js and npm must be installed.
- Run commands from the repository root unless stated otherwise.
- For N1, N5, and N6, install the dependencies before starting the program.
- N4 uses Node.js built-in HTTP functionality.

## How to Run

### N1 - npm and package.json

```bash
cd set1/n1-setup
npm install
npm start
```

### N2 - Modular Calculator

```bash
node set1/n2-calculator/index.js add 12 8
node set1/n2-calculator/index.js subtract 12 8
node set1/n2-calculator/index.js multiply 12 8
node set1/n2-calculator/index.js divide 12 8
node set1/n2-calculator/index.js average 12 8
```

Test error handling:

```bash
node set1/n2-calculator/index.js divide 12 0
node set1/n2-calculator/index.js unknown 12 8
```

### N3 - File Manager

```bash
node set1/n3-file-manager/index.js create notes.txt "Hello"
node set1/n3-file-manager/index.js read notes.txt
node set1/n3-file-manager/index.js update notes.txt " Added text"
node set1/n3-file-manager/index.js list
node set1/n3-file-manager/index.js delete notes.txt
```

### N4 - Basic HTTP Server

```bash
node set2/n4-server/server.js
```

Open these URLs in a browser:

```text
http://localhost:8000/
http://localhost:8000/about
http://localhost:8000/contact
http://localhost:8000/errorsamplepage
```

### N5 - REST API and CRUD Operations

```bash
cd set2/n5-api
npm install
npm start
```

API URL:

```text
http://localhost:8001
```

Endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### N6 - Middleware and API Testing

```bash
cd set2/n6-middleware
npm install
npm start
```

API URL:

```text
http://localhost:8002
```

Endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

Middleware features:

- Custom logger middleware records the HTTP method, URL, and date/time of incoming requests.
- JSON header middleware sets the `Content-Type` response header to `application/json`.
- Both middleware functions call `next()` to continue the request-response cycle.

## Set 1 Screenshots

### N1 - npm and package.json

![N1 Output](set1/n1-setup/screenshots/n1_output.png)

### N2 - Modular Calculator

![N2 Output](set1/n2-calculator/screenshots/n2_output.png)

### N3 - File Manager

![N3 Output-1](set1/n3-file-manager/screenshots/n3_output_1.png)

![N3 Output-2](set1/n3-file-manager/screenshots/n3_output_2.png)

## Set 2 Screenshots

### N4 - Basic HTTP Server

![N4 output](set2/n4-server/screenshots/n4_output.png)

### N5 - REST API and CRUD Operations

![N5 GET](set2/n5-api/screenshots/n5_get.png)

![N5 POST](set2/n5-api/screenshots/n5_post.png)

![N5 PUT](set2/n5-api/screenshots/n5_put.png)

![N5 DELETE](set2/n5-api/screenshots/n5_delete.png)

### N6 - Middleware and API Testing

![N6 GET](set2/n6-middleware/screenshots/n6_get.png)

![N6 POST](set2/n6-middleware/screenshots/n6_post.png)

![N6 PUT](set2/n6-middleware/screenshots/n6_put.png)

![N6 DELETE](set2/n6-middleware/screenshots/n6_delete.png)

---

**Set 1 and Set 2 - Node.js Activities**