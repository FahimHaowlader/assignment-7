# Customer Support Zone

A **React-based Customer Support Zone** designed to display customer tickets, track progress, and mark them as resolved.  
This project follows a **Figma design** and includes features like **status management, responsiveness**, and **toast notifications using React-Toastify**.

---
## 🌐 Live Link
Check out the **live version** of the project here:  
[**Customer Support Zone - Live Demo**]( https://classy-centaur-196942.netlify.app/)

## 📌 Features & Requirements

### ✅ Navbar
- Website name/logo on the left.  
- Menu items and **New Ticket** button on the right.

### ✅ Banner
- Designed according to Figma.  
- Linear gradient background.  
- Displays ticket statistics:  
  - **In Progress Count**  
  - **Resolved Count** (default = 0)

### ✅ Main Section
- **JSON Data:** Created 10–15 tickets with properties:  
  `id, title, description, customer, priority, status, createdAt`
- **Ticket Cards:** Display all ticket information in a 2-column grid (left side)  
- **Task Status Section:**  
  - Clicking a card adds it to the Task Status Section (right side)  
  - Shows **toast notifications** using React-Toastify  
  - Shows Ticket Title and a **Complete Button**  
  - Clicking Complete Button:  
    - Removes the ticket from Task Status  
    - Moves it to Resolved List  
    - Updates In Progress and Resolved counts  
    - Removes from Customer Tickets list  

### ✅ Footer
- Designed according to Figma

### ✅ Responsiveness
- Fully responsive for mobile devices

### 🔔 React-Toastify
- All alerts replaced with **stylish toast notifications**

---

## 📝 Technical Concepts

### 1️⃣ What is JSX, and why is it used?
JSX (JavaScript XML) is a syntax extension for React that allows writing HTML-like code inside JavaScript. It makes UI code more readable and easier to manage, while React efficiently renders components.

### 2️⃣ What is the difference between State and Props?
- **State:** Managed inside a component; can change over time; triggers re-render.  
- **Props:** Passed from parent to child; read-only; cannot be modified by child component.

### 3️⃣ What is the `useState` hook, and how does it work?
`useState` is a React hook that allows functional components to manage state. It returns a **state variable** and a **setter function**:  
```js
const [count, setCount] = useState(0);
```
### 4️⃣ How can you share state between components in React?
 - Lift state up to the closest common parent
 - Pass state via props
 - Use Context API or state management libraries (Redux, Zustand)

### 5️⃣ How is event handling done in React?
 - React uses synthetic events for handling actions like clicks or form submissions:
     <button onClick={handleClick}>Click Me</button>

### ⚙️ Dependencies
 - React.js
 - React-Toastify
 - TailwindCSS
 - React Icons (optional)

 ### 💻 Local Setup / How to Run
  - Clone the repository:
 ```js
  git clone https://github.com/username/customer-support-zone.git
```
  - Navigate to the project directory:
```js
  cd customer-support-zone
  ```
  - Install dependencies:
```js
  npm install
```
  - Start the development server:
  ```js
  npm start
  ```
  - Open in browser:
 ```js
  http://localhost:3000
  ```