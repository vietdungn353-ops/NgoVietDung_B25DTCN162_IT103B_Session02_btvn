let quantity = prompt("Hãy nhập só lượng sách");
quantity = Number(quantity);

if(quantity>=0 && quantity<10){
    console.log("Thư viện có ít sách");
}else if(quantity>=10 && quantity<=20){
    console.log("Thư viện có số lượng sách vừa đủ");
}else if(quantity>20){
    console.log("Thư viện có nhiều sách");
}else{
    console.log("Dữ liệu không hợp lệ");
}