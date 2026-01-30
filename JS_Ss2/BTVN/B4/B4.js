let bookName = prompt("Hãy nhập tên sách");
let nameBorrow = prompt("Hãy nhập tên người mượn");
let likeBook = prompt("Hãy nhập mức độ yêu thích từ 1 => 5").trim();

if(likeBook == "5" || likeBook == "4"){
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
}else if(likeBook == "3"){
    console.log("Sách này khá ổn, có thể mượn");
}else if(likeBook == "2" || likeBook == "1"){
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
}else{
    console.log("Dữ liệu không hợp lệ");
}