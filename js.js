function calcular(){
    //valor do input para vereficar se n esta vazio
    const valorInput = document.getElementById("valor").value;
    // pos verificação
    const valor = parseFloat(valorInput);
    // variavel do resultado
     const res = document.getElementById("res");


    //começo das condiçoes: verificar valor

    if(valorInput === "" || isNaN(valor)){
        res.innerHTML = 'Insira um valor valido';
    }else{
        //guardar o valor
       let tabuada = ""; 
//criação da tabuada
  for (let i = 1; i <= 10; i++) {
    // calcula o resultado
    let resultado = valor * i;

    //passar para tabuada
    tabuada += `${valor} x ${i} = ${resultado} <br>`;
  }

  // mostra 
  res.innerHTML = tabuada;
}
}