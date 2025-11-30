export default function Footer() {
  return (
    <footer style={{
      background: "#222",
      color: "white",
      textAlign: "center",
      padding: "15px 0",
      marginTop: "40px"
    }}>
      <p>© {new Date().getFullYear()} Balaji Store. All Rights Reserved.</p>
    </footer>
  );
}
