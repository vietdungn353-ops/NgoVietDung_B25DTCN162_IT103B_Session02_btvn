let bookName = prompt("Hãy nhập tên sách");
let bookStatus = prompt("Hãy nhập trạng thái sách ( Có sẵn - Đã mượn)").toLowerCase().trim();
let bookYear = prompt("Hãy nhập năm xuất bản");
bookYear = Number(bookYear);

if(bookStatus == "có sẵn"){
    if(bookYear>= 2020 && bookYear<=2025){
        console.log("Sách này mới và có sẵn để mượn");
    }else if(bookYear<2020 & bookYear >0){
        console.log("Sách này có sẵn nhưng đã lâu năm");
    }else{
        console.log("Dữ liệu không hợp lệ");
    }
}else if(bookStatus == "đã mượn"){
    if(bookYear>=2015 && bookYear<=2025){
        console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
    }else if(bookYear<2015 && bookYear>0){
        console.log("Sách này đã mượn và khá cũ");
    }else{
        console.log("Dữ liệu không hợp lệ");
    }
}