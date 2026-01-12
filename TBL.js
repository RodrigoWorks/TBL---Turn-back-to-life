// const iconImg = document.querySelector(".icon");
// const imgTrade = document.querySelector("#img-icon");

// iconImg.addEventListener("mouseover",function(){
//     imgTrade.src = "./TBL_icon/Pink rose/pinkflower32.png";
//     imgTrade.style.transition = "all 1s ease"; 
// });

// iconImg.addEventListener("mouseout",function(){
//     imgTrade.src = "./TBL_icon/Blue rose/blueflower32.png";
// });

// Seleciona TODOS os ícones (não apenas o primeiro)
const iconSpans = document.querySelectorAll(".icon");
    
// Adiciona o evento para cada ícone
iconSpans.forEach(function(iconSpan) {
    const imgTrade = iconSpan.querySelector("#img-icon");
    
    iconSpan.addEventListener("mouseover", function(){
        imgTrade.style.transition = "all 1s ease"; 
        imgTrade.src = "./TBL_icon/Pink rose/pinkflower32.png";
    });

    iconSpan.addEventListener("mouseout", function(){
        imgTrade.style.transition = "all 1s ease"; 
        imgTrade.src = "./TBL_icon/Blue rose/blueflower32.png";
    });
});