import { useState } from "react";

const Menu = () => {
  const [pos, setPos] = useState<number>(0);
  const [materia, setMateria] = useState<number>(0;)

  const avancar = () => {
    setPos((prev) => prev + 45);
  };

  const voltar = () => {
    setPos((prev) => prev - 45);
  };

  return (
    <div className="">
      <img
        src="https://imgs.search.brave.com/74_DKIpfNzsWGp6dvKWMGQhi4pN3w-yehoEdjgRuQRw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMuZGljaW9uYXJp/b2Rlc2ltYm9sb3Mu/Y29tLmJyL3VwbG9h/ZC9jMy85OS9yb2Rh/LWRvLWRoYXJtYS0x/X3hsLnBuZw"
        alt=""
        style={{ transform: `rotate(${pos}deg)` }}
        className="transition-all duration-600"
      />

      <p>{pos}</p>
      <button onClick={avancar}>avançar</button>
      <button onClick={voltar}>voltar</button>
    </div>
  );
};

export default Menu;
