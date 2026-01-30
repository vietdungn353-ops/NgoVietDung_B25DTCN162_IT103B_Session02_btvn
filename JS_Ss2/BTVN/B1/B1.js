let bookName = prompt("Hãy nhập tên sách");
let bookAuthor = prompt("Hãy nhập tên tác giả");
let bookYear = prompt("Hãy nhập năm xuất bản");
bookYear = Number(bookYear);

if(bookYear==2025){
    console.log("Đây là sách mới");
}else if(bookYear>=2020 && bookYear<2025){
    console.log("Sách khá mới");
}else if(bookYear<2020 && bookYear>=0){
    console.log("Sách đã cũ");
}else{
    console.log("Dữ liệu không hợp lệ");
}