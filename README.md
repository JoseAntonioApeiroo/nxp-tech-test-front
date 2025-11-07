# Deployment

To deploy the frontend app you need to install Node.JS on your operating system and clone the project.

```bash
git clone url
```

Go to the conned project folder and execute the dependencies install command.

```bash
npm install
```

With the install of the dependencies you can be able to run the project with the next command.

```bash
npm run dev
```

If you want to run the tests use the next command.

```bash
npm run test
```

The default url for the backend is http://localhost:3000, if you are running the backend in another server or port, change the value of apiUrl variable on the next file:

```
src\services\duty.service.ts
```

Frontend url is showed on the run command output.

# Frontend screenshot

![alt text](front-screenshot.png)