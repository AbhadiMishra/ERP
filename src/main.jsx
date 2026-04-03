import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { ToastContainer } from "react-toastify";
import Fallback from "./components/errorBoundary/GenericFallback.jsx";
import { Provider } from "react-redux";
import store from "./components/reduxStore/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        <BrowserRouter>
            <Fallback>
                <ToastContainer limit={2} pauseOnFocusLoss={false} />
                <QueryClientProvider client={queryClient}>
                    <App />
                </QueryClientProvider>
            </Fallback>
        </BrowserRouter>
    </Provider>,
);
