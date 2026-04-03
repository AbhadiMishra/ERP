// import {
//     TableContainer,
//     Table,
//     TableRow,
//     TableHead,
//     TableBody,
//     TableCell,
//     Paper,
//     Typography,
//     Box,
//     Button,
// } from "@mui/material";
// import { Link } from "react-router";
// import SortByAlphaOutlinedIcon from "@mui/icons-material/SortByAlphaOutlined";
// import { toast } from "react-toastify";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { userAPI } from "../../api_gateway/api.js";
// import { useState } from "react";
// import EditDrawer from "./Delete_Update.jsx";

// export default function DataTable() {
//     const queryClient = useQueryClient();

//     // 🔹 Drawer state
//     const [openDrawer, setOpenDrawer] = useState(false);
//     const [selectedUser, setSelectedUser] = useState(null);

//     // ✅ FETCH USERS
//     const {
//         data: users = [],
//         isLoading,
//         isError,
//     } = useQuery({ queryKey: ["users"], queryFn: userAPI.getAll });

//     // ✅ DELETE MUTATION
//     const deleteMutation = useMutation({
//         mutationFn: userAPI.delete,
//         onSuccess: () => {
//             toast.success("Deleted successfully");
//             queryClient.invalidateQueries(["users"]);
//         },
//         onError: (error) => {
//             toast.error(error || "Delete failed");
//         },
//     });

//     if (isLoading) return <Typography>Loading...</Typography>;
//     if (isError) return <Typography>Error loading users</Typography>;

//     return (
//         <Box>
//             <Typography variant='h6' fontWeight={600} mb={2}>
//                 De-Register / TC Report
//             </Typography>

//             <TableContainer component={Paper}>
//                 <Table>
//                     <TableHead sx={{ bgcolor: "#f1f3f5" }}>
//                         <TableRow>
//                             <TableCell>ID</TableCell>
//                             <TableCell>Name</TableCell>
//                             <TableCell>
//                                 Location
//                                 <Button sx={{ minWidth: "10px" }}>
//                                     <SortByAlphaOutlinedIcon
//                                         sx={{ fontSize: "1rem" }}
//                                     />
//                                 </Button>
//                             </TableCell>
//                             <TableCell>Department</TableCell>
//                             <TableCell>experienceYears</TableCell>
//                             <TableCell>Salary</TableCell>
//                             <TableCell>Action</TableCell>
//                         </TableRow>
//                     </TableHead>

//                     <TableBody>
//                         {users.map((ele) => (
//                             <TableRow key={ele._id}>
//                                 <TableCell>{ele._id}</TableCell>

//                                 <TableCell>
//                                     <Link to={`/staff/${ele._id}`}>
//                                         {ele.Name}
//                                     </Link>
//                                 </TableCell>
//                                 <TableCell>
//                                     {ele.location || ele.Location}
//                                 </TableCell>

//                                 <TableCell>{ele.Department}</TableCell>
//                                 <TableCell>
//                                     {ele.experienceYears ||
//                                         ele.Experience_Years}
//                                 </TableCell>
//                                 <TableCell>
//                                     {ele.salary || ele.Salary}
//                                 </TableCell>
//                                 <TableCell>
//                                     {/* ✅ OPEN DRAWER */}
//                                     <Button
//                                         size='small'
//                                         variant='contained'
//                                         onClick={() => {
//                                             setSelectedUser(ele);
//                                             setOpenDrawer(true);
//                                         }}
//                                         sx={{ m: 0.5 }}>
//                                         Update
//                                     </Button>

//                                     {/* ✅ DELETE */}
//                                     <Button
//                                         size='small'
//                                         variant='contained'
//                                         color='error'
//                                         onClick={() =>
//                                             deleteMutation.mutate(ele._id)
//                                         }
//                                         disabled={deleteMutation.isPending}
//                                         sx={{ m: 0.5 }}>
//                                         {deleteMutation.isPending
//                                             ? "Deleting..."
//                                             : "Delete"}
//                                     </Button>
//                                 </TableCell>
//                             </TableRow>
//                         ))}
//                     </TableBody>
//                 </Table>
//             </TableContainer>

//             {/* 🔥 EDIT DRAWER */}
//             <EditDrawer
//                 open={openDrawer}
//                 onClose={() => setOpenDrawer(false)}
//                 employee={selectedUser}
//             />
//         </Box>
//     );
// }

import react from "react";
import {
    TableContainer,
    Table,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
    Paper,
    Typography,
    Box,
    Button,
    TablePagination, // ✅ ADDED for pagination UI
} from "@mui/material";
import { Link } from "react-router";
import SortByAlphaOutlinedIcon from "@mui/icons-material/SortByAlphaOutlined";
import { toast } from "react-toastify";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { userAPI } from "../../api_gateway/api.js";
import { useState } from "react";
import EditDrawer from "./Delete_Update.jsx";

export function DataTable() {
    const queryClient = useQueryClient();

    // 🔹 Drawer state
    const [openDrawer, setOpenDrawer] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    // ✅ ADDED: Pagination state
    const [page, setPage] = useState(1); // page starts from 1
    const [limit, setLimit] = useState(5); // rows per page

    // ✅ FETCH USERS WITH PAGINATION
    const { data, isLoading, isError } = useQuery({
        queryKey: ["users", page, limit], // ✅ MODIFIED: include page & limit
        queryFn: () => userAPI.getAll(page, limit), // ✅ MODIFIED
    });
    console.log(data);
    // ✅ MODIFIED: extract users + total from backend response
    const users = data?.users || [];
    const total = data?.total || 0;

    // ✅ DELETE MUTATION
    const deleteMutation = useMutation({
        mutationFn: userAPI.delete,
        onSuccess: () => {
            toast.success("Deleted successfully");
            queryClient.invalidateQueries(["users"]); // ✅ works with pagination too
        },
        onError: (error) => {
            toast.error(error || "Delete failed");
        },
    });

    if (isLoading) return <Typography>Loading...</Typography>;
    if (isError) return <Typography>Error loading users</Typography>;

    return (
        <Box>
            <Typography variant='h6' fontWeight={600} mb={2}>
                De-Register / TC Report
            </Typography>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead sx={{ bgcolor: "#f1f3f5" }}>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>
                                Location
                                <Button sx={{ minWidth: "10px" }}>
                                    <SortByAlphaOutlinedIcon
                                        sx={{ fontSize: "1rem" }}
                                    />
                                </Button>
                            </TableCell>
                            <TableCell>Department</TableCell>
                            <TableCell>experienceYears</TableCell>
                            <TableCell>Salary</TableCell>
                            <TableCell>Action</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {users?.map((ele) => (
                            <TableRow key={ele._id}>
                                <TableCell>{ele._id}</TableCell>
                                <TableCell>
                                    <Link to={`/staff/${ele._id}`}>
                                        {ele.name || ele.Name}
                                        {/* ✅ REMOVED {" "} */}
                                    </Link>
                                </TableCell>
                                <TableCell>
                                    {ele.location || ele.Location}
                                </TableCell>
                                <TableCell>
                                    {ele.department || ele.Department}
                                </TableCell>
                                {/* ✅ REMOVED {" "} */}
                                <TableCell>
                                    {ele.experienceYears ||
                                        ele.Experience_Years}
                                </TableCell>
                                <TableCell>
                                    {ele.salary || ele.Salary}
                                </TableCell>
                                <TableCell>
                                    <Button
                                        size='small'
                                        variant='contained'
                                        onClick={() => {
                                            setSelectedUser(ele);
                                            setOpenDrawer(true);
                                        }}
                                        sx={{ m: 0.5 }}>
                                        Update
                                    </Button>

                                    <Button
                                        size='small'
                                        variant='contained'
                                        color='error'
                                        onClick={() =>
                                            deleteMutation.mutate(ele._id)
                                        }
                                        disabled={deleteMutation.isPending}
                                        sx={{ m: 0.5 }}>
                                        {deleteMutation.isPending
                                            ? "Deleting..."
                                            : "Delete"}
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* ✅ ADDED: PAGINATION COMPONENT */}
            <TablePagination
                component='div'
                count={total} // total records from backend
                page={page - 1} // ✅ MUI uses 0-based index
                onPageChange={(e, newPage) => setPage(newPage + 1)} // ✅ convert back to 1-based
                rowsPerPage={limit}
                onRowsPerPageChange={(e) => {
                    setLimit(parseInt(e.target.value, 10)); // ✅ update limit
                    setPage(1); // ✅ reset page when limit changes
                }}
                rowsPerPageOptions={[5, 10, 20]} // ✅ options
            />

            {/* EDIT DRAWER */}
            <EditDrawer
                open={openDrawer}
                onClose={() => setOpenDrawer(false)}
                employee={selectedUser}
            />
        </Box>
    );
}
export default react.memo(DataTable);
