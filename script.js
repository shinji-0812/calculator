function App() {
    let keys = document.querySelectorAll(".keys button");
    let number = 0;       
    let total = null;     
    let operator = null;  

    keys.forEach(e => {
        e.addEventListener("click", () => {
            let value = parseInt(e.innerHTML);

            if (!isNaN(value)) {
                
                number = (number * 10) + value;
                document.getElementById("numerical").innerHTML = number;
            } else {
                switch (e.innerHTML) {
                    case "+":
                    case "-":
                    case "X":
                    case "/":
                        if (total === null) {
                            total = number;
                        } else if (operator) {
                            
                            switch (operator) {
                                case "+": total += number; break;
                                case "-": total -= number; break;
                                case "X": total *= number; break;
                                case "/": total /= number; break;
                            }
                        }
                        number = 0;
                        operator = e.innerHTML;
                        document.getElementById("numerical").innerHTML = total;
                        break;

                    case "=":
                        if (operator) {
                            switch (operator) {
                                case "+": total += number; break;
                                case "-": total -= number; break;
                                case "X": total *= number; break;
                                case "/": total /= number; break;
                            }
                            document.getElementById("numerical").innerHTML = total;
                            number = 0;
                            operator = null; 
                        }

                        else if(number == 9112011){
                            document.querySelector("body").style.animation = "4s fade_in forwards"
                            setTimeout(()=>{
                                document.getElementById("uchifuck").style.display = "block";
                            }, 3000);
                            setTimeout(()=>{
                                document.getElementById("uchifuck").style.display = "none";
                                document.querySelector("body").style.animation = null;
                                document.getElementById("numerical").innerHTML = 0;
                                number = 0
                            },4500)
                            

                        }
                        else if(number == 10292006){
                            document.querySelector("body").style.animation = "4s fade_in forwards"
                            setTimeout(()=>{
                                document.querySelector(".sam").style.display = "block";
                                document.getElementById("sam").play();
                                document.querySelector(".box").style.display = "none"
                            }, 3000);
                            setTimeout(()=>{
                                document.querySelector(".sam").style.display = "none";
                                document.querySelector("body").style.animation = null;
                                document.getElementById("numerical").innerHTML = 0;
                                document.getElementById("sam").muted = false;
                                number = 0
                                document.querySelector(".box").style.display = "block"
                            },22000)
                            

                        }

                        break;

                    case "C":
                        number = 0;
                        total = null;
                        operator = null;
                        document.getElementById("numerical").innerHTML = 0;
                        break;
                }
            }
        });

    });

   



}

App();
