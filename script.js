//MEDIANTE EL ID  ACCEDEMOS AL ELEMENTO
const input = document.getElementById("textInput");
const button = document.getElementById("reverseBtn");
const result = document.getElementById("result");

//FUNCION RECIBE DE PARAMETRO EL TEXTO
const reverseWords = (text) => {
  return (
    text
      //LOS CORTA Y HACE EN ARRAY POR LOS ESPACIOS
      .split(" ")
      //AHORA POR CADA PALABRA LOS SEPARA, LOS REVIERTE Y LOS UNE
      .map((word) => word.split("").reverse().join(""))
      //UNE CADA PALABRA
      .join(" ")
  );
};

button.addEventListener("click", () => {
  const text = input.value;

  const reversedText = reverseWords(text);

  result.textContent = reversedText;
});
