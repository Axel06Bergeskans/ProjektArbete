import NavButton from "./NavButton";

export default function Navigation({ children }) {
  return (
    <div className="navBar">
      {children}
      <h1 className="navTitle">FlixNet</h1>
      <NavButton />
    </div>
  );
}
