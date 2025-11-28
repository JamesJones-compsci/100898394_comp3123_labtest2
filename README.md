(COMP3123 – Lab Test 2: Weather App)

Author: James Jones (100898394)

# COMP3123 – Lab Test 2  
## React Weather App (OpenWeatherMap API)

This project is a **React-based Weather Application** built for **COMP3123 – Full Stack Development**.  
It allows users to search for any city and retrieve **real-time weather data** using the OpenWeatherMap API.

The goal of the lab is to demonstrate the following:

- React component structure  
- Fetching external API data  
- Handling loading & error states  
- Clean UI/UX with reusable components  
- Environment variable management  
- Git branching workflow  
- Deployment to a cloud hosting platform  

---

## Live Demo
The deployed version of this project is available at the link below:

    - https://100898394-comp3123-labtest2.vercel.app

## Features 

- Search for any city
- Displays:
  - Temperature (°C)
  - Feels like temperature
  - Weather description
  - Weather icon
  - Humidity
  - Wind speed
- Loading indicators & error messages
- Responsive + visually polished UI
- Organized component folder structure
- API key stored securely in `.env`
- Deployed version available online (Vercel or Render)

---

##  Project Structure



/src
/components
SearchBar.jsx
WeatherCard.jsx
/styles
App.css
SearchBar.css
WeatherCard.css
App.jsx
index.jsx


This folder structure follows a **clean separation** of components and styles.

---

##  Technologies Used

- **React 18**
- **Vite** (fast dev server)
- **OpenWeatherMap API**
- **CSS Modules / custom styling**
- **Git & GitHub**
- **Deployment:** Vercel or Render

---

##  Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/100898394_comp3123_labtest2.git
cd 100898394_comp3123_labtest2

2. Install Dependencies
npm install

3. Add Your API Key

Create the file:

.env


Inside add:

VITE_OPENWEATHER_KEY=YOUR_KEY_HERE

4. Run the Development Server
npm run dev


The project runs at: http://localhost:3000/

API Usage Example
Weather Request Format
https://api.openweathermap.org/data/2.5/weather?q={CITY}&appid={API_KEY}&units=metric

Example (Toronto)
https://api.openweathermap.org/data/2.5/weather?q=Toronto&appid=YOUR_KEY&units=metric

### Screenshots

**Weather App Home Pages**

![Weather App 1](assets/weather_app1.PNG)
![Weather App 2](assets/weather_app2.PNG)
![Weather App 3](assets/weather_app3.PNG)

**Postman Tests / API Verification**

![Postman Proof 1](assets/get_proof1.PNG)
![Postman Proof 2](assets/get_proof2.PNG)
![Postman Proof 3](assets/get_proof3.PNG)

**Vercel Deployment Dashboard**

![Vercel Dashboard 1](assets/vercel_dashboard_proof.PNG)
![Vercel Dashboard 2](assets/vercel_dashboard_proof2.PNG)
![Vercel Dashboard 3](assets/vercel_dashboard_proof3.PNG)
![Vercel Dashboard 4](assets/vercel_dashboard_proof4.PNG)

**Vercel Deployment Screenshots**

![Vercel Deploy Proof 1](assets/vercel_deploy_proof.PNG)
![Vercel Deploy Proof 2](assets/vercel_deploy_proof2.PNG)

**Git / Commit Proofs**

![Git Proof](assets/git_proof.PNG)
![Git Deploy Proof](assets/git_deploy_proof.PNG)



Git Branching Workflow

This project uses a clear branching strategy:

main → final production code

part-1-project-setup → Vite + folder structure

part-2-app-skeleton → App.jsx + components

part-3-ui-polish → UI/UX and styling updates

deployment → deployment fixes & config

Example commands used:

git checkout -b part-2-app-skeleton
git commit -m "Add App.jsx skeleton with API placeholder"
git push -u origin part-2-app-skeleton


This demonstrates proper version control usage for the lab.

Deployment (Vercel or Render)

The project is deployed at: https://YOUR_DEPLOYED_URL_HERE

Deployment steps used:

Vercel

Go to https://vercel.com

Import GitHub repository

Add environment variable:

VITE_OPENWEATHER_KEY=YOUR_KEY

Deploy

Render

Create a "Static Site"

Connect GitHub

Build command: npm install && npm run build

Publish directory: dist/