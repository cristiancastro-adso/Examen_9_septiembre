import { useNavigate } from "react-router-dom"

function Login(){
    const navigate = useNavigate()

    const enviar = () =>{
        navigate('/Home')
    }

    return(
        <div id="log">
            <h2>Login</h2>
            <form onSubmit={enviar}>
                <label>Correo:</label>
                <br />
                <input type="email" />
                <br />
                <label>Contraseña:</label>
                <br />
                <input type="password"/>
                <br /><br />
                <button type="submit">Aceptar</button>
            </form>
        </div>
    )
}

export default Login