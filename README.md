# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Create Projects:
npm create vite@latest

## Run project
npm run dev

1. Internal Style:
2. Third party style -> npm install styled-components
3.	Copy & paste index.css from https://github.com/gitdagray/react_styling_components/blob/main/src/index.css to your project index.css and check the div classname in App.jsx file,
4.	If you get this this warining in console, “The component styled.button with the id of "sc-dlfnOL" has been created dynamically.You may see this warning because you've called styled inside another component.To resolve this only create new StyledComponents outside of any render method and function component.”
5.	Solution : Styled Component used before function componet .
Event Handling:
1.	<Button onClick = {print}>Click Me</Button> -> Once its load, click the button
2.	       <Button onClick = {print()}>Click Me</Button> -> While loading itself, call this method
3.	      <NewButton onClick = { () => { print1("Click New Button")}}>New</NewButton>  -> While passing parameter, use  anonymous function.
