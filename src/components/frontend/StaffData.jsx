import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { authAPI } from "../../api_gateway/api.js";

export default function StaffData() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState({});
    useEffect(() => {
        const record = async () => {
            try {
                const res = await authAPI.post(`/api/staff`, { id: id });
                if (res.status === 200) {
                    setUser(res.data);
                } else if (res.status === 401) {
                    navigate("/");
                }
            } catch (error) {
                console.error(error);
                navigate("/");
            }
        };
        record();
    }, [id]);

    return (
        <>
            {Object.keys(user)?.map((key) => {
                return <div key={key}>{user[key]}</div>;
            })}
        </>
    );
}
