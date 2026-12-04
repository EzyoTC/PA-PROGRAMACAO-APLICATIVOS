import { useState } from "react"
import api from "../../services/api"
import "./style.css"

export default function CadastrarPage() {
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [telefone, setTelefone] = useState("")
    const [mensagem, setMensagem] = useState("")
    const [erro, setErro] = useState("")

    async function cadastrarCliente(event) {
        // evita que a pagina seja recarregada quando mudar os dados
        event.preventDefault()
        setMensagem("")
        setErro("")


        //o codigo abaixo pode dar erro
        // o try é pra tentar
        //o catch é para capturar o erro e mostrar uma mensagem
        // mais organizada para o usuario.
        try{
            await api.post("/usuarios", {nome, email, telefone})
            setNome("")
            setEmail("")
            setTelefone("")
            setMensagem("Cliente cadastrado com sucesso!")

        } catch (error) {
            console.log("erro ao cadastrar usuario: ", error)
            setErro("Não foi possivel cadastrar no momento.")
        }
    }

    