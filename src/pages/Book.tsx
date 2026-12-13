import { useEffect } from "react";

const SQUARE_URL = "https://joancruzbarbershop.square.site";

const Book = () => {
  useEffect(() => {
    window.location.replace(SQUARE_URL);
  }, []);

  return null;
};

export default Book;
