import "./style.css"

export default function rodape() {
const anoAtual = new Date().getFullYear();

return (
    <footer>
        <p>&copy; {anoAtual} Todos os direitos reservados.</p>
        <p>SENAI - BAHIA </p>
    </footer>
);
}