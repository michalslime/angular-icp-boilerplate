# `angular-icp-boilerplate`

Welcome to `angular-icp-boilerplate` project. Use it as your starting point in developing web3 app using ICP blockchain and Angular for frontend

## Running the project locally

Run local replica
```bash
dfx start --background
```

Deploy backend canister. Run it in folder with dfx.json
```bash
dfx deploy angular-icp-boilerplate-backend
```

Copy the canister id and paste in in environments.ts

Build the frontend app. Run it in folder with dfx.json
```bash
npm run build
```

Deploy all canisters
```bash
dfx deploy
```