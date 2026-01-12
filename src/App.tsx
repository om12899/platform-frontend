import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import React from "react";
import { ToastContainer } from "react-toastify";
import { client } from "./config/query-client";
import AppRouter from "./router/AppRouter";

function App() {
  return (
    <React.StrictMode>
      <QueryClientProvider client={client}>
        <ReactQueryDevtools initialIsOpen={false} />
        <AppRouter />
        <ToastContainer />
      </QueryClientProvider>
    </React.StrictMode>
  );
}

export default App;
