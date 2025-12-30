import { PT_Sans } from "next/font/google";
const font = PT_Sans({ weight: ["400"], subsets: ["latin"] });
export const metadata = {
  title: "shoping",
};
export default function Layout({ children }) {
  return (
    <div className={`${font.className}`}>
      this is COMPUTING
      {children}
    </div>
  );
}
