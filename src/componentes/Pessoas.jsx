import styles from "./Pessoas.module.css"

function Pessoas({nome,  idade, profissao, foto, estadocivil, renda, sexo, gastos, altura, peso, tel}){
    return(
        <div className={styles.pessoaContainer}>
            <h2 className={styles.pessoaContent}> Perfil Pessoas</h2>
            <img src={foto} alt={nome}/>
            <h3>Nome: {nome}</h3>
            <h3>Idade: {idade}</h3>
            <h3>Profissão: {profissao}</h3>
            <h3>Estado civil: {estadocivil} </h3>
            <h3>Renda: {renda}</h3>
            <h3>Sexo: {sexo}</h3>
            <h3>Gastos: {gastos}</h3>
            <h3>Altura: {altura}</h3>
            <h3>Peso: {peso}</h3>
            <h3>Telefone: {tel}</h3>
        </div>
    )
}

export default Pessoas