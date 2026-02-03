function characterCount() {
   let input = document.querySelector(".input");

   input.addEventListener("input", () => {
      let char = document.querySelector(".char").textContent = input.value
      let text = char.replace(/\s/g, "").length;
      document.querySelector(".charCountNo").textContent = text;
   })
}

characterCount();