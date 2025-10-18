function Footer() {
  const phoneNumber = "5558267917"; // número sin espacios ni signos
  const whatsappLink = `https://wa.me/52${phoneNumber}`; // enlace a WhatsApp

  return (
    <footer style={{ textAlign: "center", padding: "1rem", backgroundColor: "#222", color: "white" }}>
      <div>Envases Plasji © {new Date().getFullYear()} - Todos los derechos reservados</div>
      <div>
        Contáctanos por{" "}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#25D366", textDecoration: "none", fontWeight: "bold" }}
        >
          WhatsApp
        </a>
      </div>
    </footer>
  );
}

export default Footer;
