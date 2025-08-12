import RGPLogo from "../../Images/RGP-Logo.png";
export default function Footer() {
  return (
    <footer className="main-footer">
      <p>
        &copy; {new Date().getFullYear()}{" "}
        <img src={RGPLogo} className="logoImg" height={25} width={25} />
        All rights reserved.
      </p>
    </footer>
  );
}
