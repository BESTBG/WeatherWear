import { Link } from "react-router-dom";
import { mainRoute } from "../../utils/constants";

const BackHome = () => {
  return (
    <Link
      to={mainRoute}
      className="mb-6 inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20 dark:bg-[#13a4ec1a] dark:text-[#13a4ec] dark:hover:bg-[#13a4ec2e] dark:ring-1 dark:ring-white/10"
    >
      <span className="material-symbols-outlined">arrow_back</span>
      Back to Home
    </Link>
  );
};

export default BackHome;
