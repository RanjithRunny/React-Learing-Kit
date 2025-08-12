import RGPLogo from "../../Images/RGP-Logo.png";

export default function Header() {
  return (
    <header className="main-header">
      <img src={RGPLogo} className="logoImg" height={50} width={50} />
      <span>LEARN IT!</span>
    </header>
  );
}
