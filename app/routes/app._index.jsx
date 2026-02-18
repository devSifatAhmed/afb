import { useNavigate } from "react-router";
import { useEffect } from "react";

export default function Index() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/app/forms/");
  }, [navigate]);

  return null;
}