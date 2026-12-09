import { useNavigate } from "react-router-dom";
import { AuroraHero } from "../components/AuroraHero";

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <AuroraHero
      onPrimaryClick={() => navigate("/router-notes")}
      onSecondaryClick={() => navigate("/router-notes")}
    />
  );
}

export default LandingPage;
