let bookName = prompt("Hãy nhập tên sách");
let nameBorrow = prompt("Hãy nhập tên người mượn");
let bookStatus = prompt("Hãy nhập tình trạng sách ( Có sẵn | Đã mượn | Không có sẵn )").toLowerCase().trim();
let dayBorrow = prompt("Hãy nhập số ngày mượn");
dayBorrow = Number(dayBorrow);
let cardLibrary = prompt("Bạn có thẻ thư viện không ? (Có - Không)").toLowerCase().trim();
let cardStatus;
let check_day_borrow

if(cardLibrary == "có"){
    cardStatus = true;
}else if(cardStatus == "không"){
    cardStatus = false;
}

if(dayBorrow<=30 & dayBorrow>0){
    check_day_borrow = true;
}

if(bookStatus == "có sẵn"){
    if(cardStatus){
        console.log("Chúc mừng, bạn có thể mượn sách này");
    }else if(!cardStatus){
        console.log("Bạn cần có thẻ thư viện");
    }else{
        console.log("Dữ liệu không hợp lệ");
    }
}else if(bookStatus == "đã mượn" && check_day_borrow == true){
    if(cardStatus){
        console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
    }else if(!cardStatus){
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
    }else{
        console.log("Dữ liệu không hợp lệ");
    }
}else if(bookStatus == "không có sẵn"){
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
}else{
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}