import { Link, NavLink } from "react-router-dom";
import "./style.css"

export default function cabecalho() {
    return (
        <header>
            <Link to="/">Gestão SENAI</Link>

            <nav>
                <NavLink to="/cadastrar">Cadastrar</NavLink>
                <NavLink to="/clientes">Clientes</NavLink>
            </nav>
        </header>
    );
}