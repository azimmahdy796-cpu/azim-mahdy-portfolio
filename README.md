# Azim Mahdy — Personal Portfolio

A responsive, dark-premium personal portfolio starter with:
- Responsive homepage, about, skills, projects and contact sections
- Mobile navigation and subtle animated artwork
- Express backend with a contact API
- Optional MongoDB storage for contact messages

## Run in Replit
1. Create a new Node.js project.
2. Upload/extract this project into it, keeping `server.js`, `package.json`, and the `public` folder in the project root.
3. In the Shell, run `npm install`.
4. Click Run, or run `npm start`.
5. Open the web preview.

## Enable contact-message storage
1. Create a MongoDB database and obtain its connection string.
2. Copy `.env.example` to `.env`.
3. Put your connection string in `MONGODB_URI`.
4. Restart the app.

Without MongoDB configured, the site still runs, but the contact form cannot save messages. The email link is a placeholder and should be changed to your real contact email.

## Personalize before publishing
- Replace `azim@example.com` in `public/index.html` with your preferred public contact email.
- Review the biography and skills; only list skills you actually have.
- Replace the sample project descriptions or add links to your real projects.
- Add your own photo only if you want one.

## Security note
Do not publish your `.env` file or share your database password. Keep `.env` private; it is excluded by `.gitignore`.
