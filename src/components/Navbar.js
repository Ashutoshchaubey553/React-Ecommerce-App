import React, { useContext, useState } from "react";
import { Navbar, Nav, Container, Form, FormControl, Button, Badge } from "react-bootstrap";
import { AppContext } from "../context/AppContext";

function AppNavbar({ onSearch }) {
  const {
    cart,
    darkMode,
    setDarkMode,
    theme,
    setTheme
  } = useContext(AppContext);

  const [searchText, setSearchText] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchText);
    }
  };

  return (
    <Navbar expand="lg" className="navbar" variant={darkMode ? "dark" : "light"}>
      <Container>
        {/* Brand */}
        <Navbar.Brand href="/">🛍️ E-Commerce</Navbar.Brand>

        <Navbar.Toggle />
        <Navbar.Collapse>

          {/* Links */}
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/checkout">Checkout</Nav.Link>
          </Nav>

          {/* Search Bar */}
          <Form className="d-flex me-3" onSubmit={handleSearch}>
            <FormControl
              type="search"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <Button type="submit" className="ms-2 btn-primary">
              🔍
            </Button>
          </Form>

          {/* Theme Buttons */}
          <div className="me-3">
            <Button
              size="sm"
              className="me-1"
              variant="light"
              onClick={() => setTheme("blue")}
            >
              🔵
            </Button>
            <Button
              size="sm"
              variant="light"
              onClick={() => setTheme("green")}
            >
              🟢
            </Button>
          </div>

          {/* Dark Mode Toggle */}
          <Button
            size="sm"
            className="me-3"
            variant={darkMode ? "secondary" : "outline-secondary"}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </Button>

          {/* Cart Icon */}
          <Button variant="outline-light" className="position-relative cart-btn">
            🛒
            {cart.length > 0 && (
              <Badge
                pill
                bg="danger"
                className="cart-badge"
              >
                {cart.length}
              </Badge>
            )}
          </Button>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;






