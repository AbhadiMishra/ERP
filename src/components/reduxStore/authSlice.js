// // import { createSlice } from "@reduxjs/toolkit";

// // export const authSlice = createSlice({
// //   name: "auth",
// //   // Fixed typo: "intialState" -> "initialState"
// //   initialState: {
// //     user: null,
// //     role: null,
// //     isAuthenticated: false
// //   },
// //   reducers: {
// //     login: (state, action) => {
// //       // action.payload should be the object { user, success, role }
// //       state.user = action.payload.user;

// //       // Fixed: state.isAuthenticated is a property, not a function
// //       state.isAuthenticated = action.payload.success;

// //       state.role = action.payload.role;
// //     },

// //     logout: (state) => {
// //       state.user = null;
// //       state.isAuthenticated = false; // Usually better as false than null
// //       state.role = null;
// //     },

// //     show: (state) => {
// //       // In Redux Toolkit, state is a "Proxy" object.
// //       // To see the real data in console, use current(state)
// //       console.log("Current Auth State:", JSON.parse(JSON.stringify(state)));
// //     },
// //   },
// // });

// // export const { login, logout, show } = authSlice.actions;
// // export default authSlice.reducer;

// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { authAPI } from "../../api_gateway/api";

// // ✅ CHECK AUTH (cookie-based)
// export const checkAuth = createAsyncThunk(
//     "auth/checkAuth",
//     async (_, { rejectWithValue }) => {
//         try {
//             const data = await authAPI.verify(); // 🔥 use API gateway
//             return data; // { user, role }
//         } catch (err) {
//             return rejectWithValue(err || "Auth failed");
//         }
//     },
// );

// const initialState = {
//     user: null,
//     role: null,
//     isAuthenticated: false,
//     loading: true,
// };

// export const authSlice = createSlice({
//     name: "auth",
//     initialState,

//     reducers: {
//         login: (state, action) => {
//             state.user = action.payload?.user || null;
//             state.role = action.payload?.role || null;
//             state.isAuthenticated = true;
//         },

//         logout: (state) => {
//             state.user = null;
//             state.role = null;
//             state.isAuthenticated = false;
//         },
//         show: (state) => {
//       // In Redux Toolkit, state is a "Proxy" object.
//       // To see the real data in console, use current(state)
//       console.log("Current Auth State:", JSON.parse(JSON.stringify(state)));
//     },
//     },

//     extraReducers: (builder) => {
//         builder
//             .addCase(checkAuth.pending, (state) => {
//                 state.loading = true;
//             })
//             .addCase(checkAuth.fulfilled, (state, action) => {
//                 state.user = action.payload?.user || null;
//                 state.role = action.payload?.role || null;
//                 state.isAuthenticated = true;
//                 state.loading = false;
//             })
//             .addCase(checkAuth.rejected, (state) => {
//                 state.user = null;
//                 state.role = null;
//                 state.isAuthenticated = false;
//                 state.loading = false;
//             });
//     },
// });

// export const { login, logout } = authSlice.actions;
// export default authSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authAPI } from "../../api_gateway/api";

// Thunk for cookie-based verification
export const checkAuth = createAsyncThunk(
    "auth/checkAuth",
    async (_, { rejectWithValue }) => {
        try {
            return await authAPI.verify();
        } catch (err) {
            return rejectWithValue(err.response?.data || "Auth failed");
        }
    },
);

const initialState = {
    user: null,
    role: null,
    isAuthenticated: false,
    loading: true,
};

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action) => {
            state.user = action.payload?.user;
            state.role = action.payload?.role;
            state.isAuthenticated = true;
        },
        logout: (state) => {
            state.user = null;
            state.role = null;
            state.isAuthenticated = false;
        },
        show: (state) => {
            console.log(
                "Current Auth State:",
                JSON.parse(JSON.stringify(state)),
            );
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(checkAuth.pending, (state) => {
                state.loading = true;
            })
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.user = action.payload?.user;
                state.role = action.payload?.role;
                state.isAuthenticated = !!action.payload?.user;
                state.loading = false;
            })
            .addCase(checkAuth.rejected, (state) => {
                state.user = null;
                state.role = null;
                state.isAuthenticated = false;
                state.loading = false;
            });
    },
});

export const { login, logout, show } = authSlice.actions;
export default authSlice.reducer;
